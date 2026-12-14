import {readFileSync} from 'node:fs';import {spawnSync} from 'node:child_process';
for(const p of ['engine/core.mjs','engine/input.mjs','cli.mjs','api/server.mjs','app.mjs','examples/samples.mjs','mcp/server.mjs','mcp/tools.mjs','benchmarks/context.mjs']){if(spawnSync(process.execPath,['--check',p],{stdio:'inherit'}).status!==0)throw Error('Syntax check: '+p)}
for(const p of ['engine/core.mjs','app.mjs']){const s=readFileSync(p,'utf8');for(const re of [/\beval\s*\(/,/\bnew\s+Function\s*\(/,/\bfetch\s*\(/,/\bchild_process\b/,/\bnode:fs\b/,/\bnode:http\b/,/\.innerHTML\s*=/,/\blocalStorage\b/])if(re.test(s))throw Error('Unexpected capability in '+p)}
const html=readFileSync('index.html','utf8');if(!html.includes("connect-src 'none'")||!html.includes("object-src 'none'")||/<script[^>]+https?:/i.test(html))throw Error('CSP policy failure');
console.log('Core and browser source policy passed (heuristic, not certification).');
