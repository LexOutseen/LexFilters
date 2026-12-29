import fs from 'node:fs'
import {compile,keys} from './compile.mjs'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const files=Object.fromEntries(keys.map(k=>[k,fs.readFileSync(k+'.txt','utf8').replaceAll('\r','')]))
compile(files)
const data=JSON.stringify({schema:1,revision:process.env.GITHUB_SHA||'local',files})
if(Buffer.byteLength(data)>512000)throw Error('Feed exceeds limit')
if(!process.argv.includes('--check'))fs.writeFileSync('filters.json',data)
console.log('Validated four lists')
