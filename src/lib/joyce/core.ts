import { z } from "zod";
export const MODEL = "gemini-4-argon";
export const WELCOME = "Welcome to PlatFormula One, a B2B AI-Native Startup Accelerator Program and Voice Driven Venture Vibe Studio";
export const profileSchema = z.object({company:z.string().max(200).optional(),founder:z.string().max(200).optional(),intent:z.string().max(4000).optional(),customer:z.string().max(2000).optional(),stage:z.string().max(200).optional(),constraints:z.string().max(2000).optional()}).strict();
export type Memory = {profile:z.infer<typeof profileSchema>;artifacts:{id:string;kind:string;content:string;source:string}[];workItems:{id:string;title:string;status:string}[];turns:{role:string;text:string}[]};
export function emptyMemory():Memory{return {profile:{},artifacts:[],workItems:[],turns:[]};}
export function stageTool(memory:Memory,name:string,args:unknown,id:string):unknown{
 if(name==="readCompanyMemory")return structuredClone(memory);
 if(name==="saveCompanyProfile"){memory.profile={...memory.profile,...profileSchema.parse(args)};return {saved:true,profile:memory.profile,source:"founder conversation"};}
 if(name==="saveArtifact"){const a=z.object({kind:z.enum(["pitch","agent-configuration"]),content:z.string().min(1).max(12000)}).strict().parse(args);memory.artifacts.push({id,...a,source:"Gemini draft grounded in founder conversation"});return {saved:true,id,kind:a.kind};}
 if(name==="createWorkItem"){const a=z.object({title:z.string().min(1).max(500)}).strict().parse(args);memory.workItems.push({id,title:a.title,status:"open"});return {saved:true,id,title:a.title};}
 throw new Error("Unknown Joyce tool");
}

const providerPart = z.object({
 text:z.string().optional(), thought:z.boolean().optional(),
 functionCall:z.object({name:z.string().min(1),id:z.string().optional(),args:z.record(z.string(),z.unknown()).optional()}).passthrough().optional(),
}).passthrough();
/** Validate provider metadata and preserve thought signatures and call IDs. */
export function verifiedProviderTurn(body:unknown){
 const parsed=z.object({
  modelVersion:z.string().regex(/^gemini-4-argon(?:$|[-.])/),
  candidates:z.array(z.object({finishReason:z.literal("STOP"),content:z.object({role:z.literal("model"),parts:z.array(providerPart).min(1)}).passthrough()})).min(1),
 }).safeParse(body);
 if(!parsed.success)throw new Error("Gemini 4 returned an incomplete or unverifiable response. No changes were saved.");
 return {modelVersion:parsed.data.modelVersion,content:parsed.data.candidates[0].content};
}
