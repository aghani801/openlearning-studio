// Experimental, bounded, legacy MCP stdio adapter. No external requests.
import {run} from '../engine/core.mjs';
import {MAX_INPUT} from '../engine/input.mjs';
import {tools} from './tools.mjs';
import {pathToFileURL} from 'node:url';
const versions=new Set(['2025-11-25','2025-06-18','2025-03-26']);
const names=new Map(tools.map(t=>[t.name,t.name.replaceAll('_','-')]));
export function createSession(){
 let ready=false,initialized=false;
 return function handle(m){
  const valid=m&&typeof m==='object'&&!Array.isArray(m)&&m.jsonrpc==='2.0'&&typeof m.method==='string';
  const id=valid&&Object.hasOwn(m,'id')?m.id:null;
  const error=(code,message)=>({jsonrpc:'2.0',id,error:{code,message}}),ok=result=>({jsonrpc:'2.0',id,result});
  if(!valid)return error(-32600,'Invalid request');
  if(!Object.hasOwn(m,'id')){if(m.method==='notifications/initialized'&&initialized)ready=true;return null}
  if(typeof id!=='string'&&!(typeof id==='number'&&Number.isInteger(id)))return error(-32600,'Invalid id');
  if(m.method==='initialize'){if(initialized)return error(-32600,'Already initialized');const v=m.params?.protocolVersion;if(typeof v!=='string')return error(-32602,'Missing protocol version');initialized=true;return ok({protocolVersion:versions.has(v)?v:'2025-11-25',capabilities:{tools:{}},serverInfo:{name:'openlearning-studio',version:'0.1.0'}})}
  if(m.method==='ping')return ok({});
  if(!ready)return error(-32002,'Session not initialized');
  if(m.method==='tools/list')return ok({tools});
  if(m.method==='tools/call'){
   const op=names.get(m.params?.name);if(!op)return error(-32602,'Unknown tool');
   try{const result=run(op,m.params.arguments);return ok({content:[{type:'text',text:JSON.stringify(result)}],isError:false})}catch{return ok({content:[{type:'text',text:'Invalid input. Review the tool schema and synthetic example.'}],isError:true})}
  }
  return error(-32601,'Method not found');
 }
}
export async function serve(input,output){
 const handle=createSession();let parts=[],size=0,discard=false;
 const write=x=>{if(x!==null)output.write(JSON.stringify(x)+'\n')};
 function line(){
  if(discard)write({jsonrpc:'2.0',id:null,error:{code:-32600,message:'Request exceeds 1 MiB'}});
  else if(size){let m;try{m=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(Buffer.concat(parts)))}catch{write({jsonrpc:'2.0',id:null,error:{code:-32700,message:'Parse error'}});parts=[];size=0;return}write(handle(m))}
  parts=[];size=0;discard=false;
 }
 function add(b){if(discard)return;size+=b.length;if(size>MAX_INPUT){parts=[];discard=true}else if(b.length)parts.push(b)}
 for await(const chunk of input){const b=Buffer.from(chunk);let start=0;for(let i=0;i<b.length;i++)if(b[i]===10){add(b.subarray(start,i));line();start=i+1}add(b.subarray(start))}
 if(size||discard)line();
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)await serve(process.stdin,process.stdout);
