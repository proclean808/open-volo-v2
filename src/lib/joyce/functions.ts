import { createServerFn } from "@tanstack/react-start";
import { authMiddleware } from "@/lib/auth/middleware";
import { z } from "zod";
export const getJoyceMemory=createServerFn({method:"GET"}).middleware([authMiddleware]).handler(async({context})=>{const {readMemory}=await import("./runtime.server");return readMemory(context.userId);});
export const speakToJoyce=createServerFn({method:"POST"}).middleware([authMiddleware]).validator(z.object({text:z.string().trim().min(1).max(4000),requestId:z.string().uuid()}).strict()).handler(async({context,data})=>{const {runJoyce}=await import("./runtime.server");return runJoyce(context.userId,data.text,data.requestId);});
export const cancelJoyce=createServerFn({method:"POST"}).middleware([authMiddleware]).validator(z.object({requestId:z.string().uuid()}).strict()).handler(async({context,data})=>{const {getSql}=await import("@/lib/db");const sql=await getSql();await sql.query("INSERT INTO joyce_turns(user_id,request_id,status) VALUES ($1,$2,'cancelled') ON CONFLICT(user_id,request_id) DO UPDATE SET status='cancelled' WHERE joyce_turns.status='running'",[context.userId,data.requestId]);return {cancelled:true};});
