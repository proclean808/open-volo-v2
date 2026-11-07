import test from "node:test";
import assert from "node:assert/strict";
import { emptyMemory, stageTool, MODEL, WELCOME, verifiedProviderTurn } from "./core.ts";
test("required Gemini model and exact spoken welcome",()=>{assert.equal(MODEL,"gemini-4-argon");assert.equal(WELCOME,"Welcome to PlatFormula One, a B2B AI-Native Startup Accelerator Program and Voice Driven Venture Vibe Studio");});
test("spoken corrections preserve other company facts",()=>{const m=emptyMemory();stageTool(m,"saveCompanyProfile",{company:"PlatFormula.One",founder:"Jonathan",intent:"Voice company operations"},"a");stageTool(m,"saveCompanyProfile",{intent:"Accountable voice company operations"},"b");assert.equal(m.profile.company,"PlatFormula.One");assert.equal(m.profile.intent,"Accountable voice company operations");});
test("invalid or unrelated tool actions cannot mutate memory",()=>{const m=emptyMemory();assert.throws(()=>stageTool(m,"saveCompanyProfile",{company:"x",user_id:"victim"},"a"));assert.throws(()=>stageTool(m,"runShell",{command:"anything"},"b"));assert.deepEqual(m,emptyMemory());});
test("company-specific artifacts and work items execute",()=>{const m=emptyMemory();stageTool(m,"saveArtifact",{kind:"agent-configuration",content:'{"name":"Joyce","company":"PlatFormula.One"}'},"a");stageTool(m,"saveArtifact",{kind:"pitch",content:"A voice-native founder workspace."},"b");stageTool(m,"createWorkItem",{title:"Interview three founders"},"c");assert.equal(m.artifacts.length,2);assert.equal(m.workItems[0].title,"Interview three founders");});
test("retrieved memory is a snapshot, not a mutable reference",()=>{const m=emptyMemory();const snapshot=stageTool(m,"readCompanyMemory",{},"a") as ReturnType<typeof emptyMemory>;m.profile.company="Changed";assert.equal(snapshot.profile.company,undefined);});

test("provider validation rejects fallback, truncated, blocked and malformed replies",()=>{
 const reply={modelVersion:"gemini-4-argon-001",candidates:[{finishReason:"STOP",content:{role:"model",parts:[{text:"Saved."}]}}]};
 assert.equal(verifiedProviderTurn(reply).modelVersion,"gemini-4-argon-001");
 for(const version of ["gemini-3.8-flash","gemini-4-argonaut",undefined])assert.throws(()=>verifiedProviderTurn({...reply,modelVersion:version}));
 for(const finishReason of ["MAX_TOKENS","SAFETY",undefined])assert.throws(()=>verifiedProviderTurn({...reply,candidates:[{...reply.candidates[0],finishReason}]}));
 assert.throws(()=>verifiedProviderTurn({}));
});
test("provider validation preserves signed tool parts and call IDs",()=>{
 const reply={modelVersion:"gemini-4-argon",candidates:[{finishReason:"STOP",content:{role:"model",parts:[{thoughtSignature:"provider-signature",functionCall:{name:"createWorkItem",id:"call-123",args:{title:"Interview founders"}}}]}}]};
 const result=verifiedProviderTurn(reply);
 assert.equal(result.content.parts[0].thoughtSignature,"provider-signature");
 assert.equal(result.content.parts[0].functionCall?.id,"call-123");
});
