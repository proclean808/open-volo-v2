import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { PGlite } from "@electric-sql/pglite";
import { COMMIT_TURN_SQL } from "./persistence.ts";
async function setup(){const db=new PGlite();await db.exec(await readFile(new URL("../../../migrations/0002_joyce.sql",import.meta.url),"utf8"));await db.query("INSERT INTO joyce_memory(user_id) VALUES ('owner-a'),('owner-b')");return db;}
test("committed memory survives re-read and remains owner-scoped",async()=>{const db=await setup();try{await db.query("INSERT INTO joyce_turns(user_id,request_id,status) VALUES ('owner-a','turn-1','running')");const result=await db.query(COMMIT_TURN_SQL,["owner-a","turn-1",JSON.stringify({profile:{company:"PlatFormula.One"}}),0,JSON.stringify({answer:"Saved",model:"gemini-4-argon"})]);assert.equal(result.rows.length,1);const a=await db.query<{data:{profile:{company:string}}}>("SELECT data FROM joyce_memory WHERE user_id=$1",["owner-a"]);assert.equal(a.rows[0].data.profile.company,"PlatFormula.One");const b=await db.query<{revision:number}>("SELECT revision FROM joyce_memory WHERE user_id=$1",["owner-b"]);assert.equal(b.rows[0].revision,0);const retry=await db.query(COMMIT_TURN_SQL,["owner-a","turn-1","{}",0,"{}"]);assert.equal(retry.rows.length,0);}finally{await db.close();}});
test("cancelled and stale turns cannot commit changes",async()=>{const db=await setup();try{await db.query("INSERT INTO joyce_turns(user_id,request_id,status) VALUES ('owner-a','cancelled','cancelled'),('owner-a','stale','running')");const cancelled=await db.query(COMMIT_TURN_SQL,["owner-a","cancelled","{}",0,"{}"]);assert.equal(cancelled.rows.length,0);await db.query("UPDATE joyce_memory SET revision=1 WHERE user_id='owner-a'");const stale=await db.query(COMMIT_TURN_SQL,["owner-a","stale","{}",0,"{}"]);assert.equal(stale.rows.length,0);const row=await db.query<{revision:number}>("SELECT revision FROM joyce_memory WHERE user_id='owner-a'");assert.equal(row.rows[0].revision,1);}finally{await db.close();}});

test("competing turns cannot both commit against the same revision",async()=>{
 const db=await setup();
 try{
  await db.query("INSERT INTO joyce_turns(user_id,request_id,status) VALUES ('owner-a','first','running'),('owner-a','second','running')");
  const first=await db.query(COMMIT_TURN_SQL,["owner-a","first",JSON.stringify({profile:{company:"First"}}),0,"{}"]);
  const second=await db.query(COMMIT_TURN_SQL,["owner-a","second",JSON.stringify({profile:{company:"Second"}}),0,"{}"]);
  assert.equal(first.rows.length,1);assert.equal(second.rows.length,0);
  const row=await db.query<{data:{profile:{company:string}}}>("SELECT data FROM joyce_memory WHERE user_id='owner-a'");
  assert.equal(row.rows[0].data.profile.company,"First");
 }finally{await db.close();}
});
