import {readFileSync} from 'node:fs';import {spawnSync} from 'node:child_process';
for(const p of ['engine/core.mjs','engine/input.mjs','cli.mjs','api/server.mjs']){if(spawnSync(process.execPath,['--check',p],{stdio:'inherit'}).status!==0)throw Error('Syntax check: '+p)}
for(const p of ['engine/core.mjs']){const s=readFileSync(p,'utf8');for(const re of [/\beval\s*\(/,/\bnew\s+Function\s*\(/,/\bfetch\s*\(/,/\bchild_process\b/,/\bnode:fs\b/,/\bnode:http\b/])if(re.test(s))throw Error('Unexpected capability in '+p)}
console.log('Core source policy passed (heuristic, not certification).');
