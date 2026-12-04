import {z} from "zod";
export const gameContextSchema=z.object({game:z.string().min(1).max(30),source:z.enum(["viewed","deck","themes"]),selected:z.array(z.string().max(200)).max(500),target:z.string().max(200).optional(),round:z.int().nonnegative().max(10000),pool:z.string().max(200),updatedAt:z.number().nonnegative()});
export type WordGameContext=z.infer<typeof gameContextSchema>;
export const gameContextsSchema=z.array(gameContextSchema).max(20);
export function mergeGameContexts(...groups:(readonly WordGameContext[]|undefined)[]){const result=new Map<string,WordGameContext>();for(const row of groups.flatMap(group=>group??[])){const old=result.get(row.game);if(!old||row.updatedAt>=old.updatedAt)result.set(row.game,row);}return [...result.values()].sort((a,b)=>b.updatedAt-a.updatedAt).slice(0,20);}
