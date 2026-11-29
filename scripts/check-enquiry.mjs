// Isolated route contract checks. No message is sent and no external API is contacted.
import ts from 'typescript';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
const require=createRequire(import.meta.url);
const {NextRequest}=require('next/server');
const calls=[];
let providerStatus=200;
const env={RESEND_API_KEY:'test-only',RECEIPT_SECRET:'isolated-test-receipt-secret',ENQUIRY_TO:'info@revboost.com'};
function load(file){const code=ts.transpileModule(readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;const exports={};const context={exports,require(name){if(name==='@/content/enquiry')return load('src/content/enquiry.ts');if(name==='./services')return load('src/content/services.ts');return require(name);},process:{env},Buffer,URL,AbortSignal,fetch:async(url,options)=>{calls.push({url,options});return new Response(JSON.stringify(providerStatus===200?{id:'test-accepted-message'}:{error:'unavailable'}),{status:providerStatus});}};vm.runInNewContext(code,context,{filename:file});return exports;}
const handler=load('src/app/api/enquiry/route.ts');const receipt=load('src/app/api/receipt/route.ts');
const valid={name:'Test Person',email:'test@example.com',service:'branding',brief:'A sample brief for an isolated route test.',submissionId:'c86bc809-a38b-4c1f-9731-8024a5d51a01'};
function request(data,headers={}){return new NextRequest('http://localhost:3000/api/enquiry',{method:'POST',headers:{'Content-Type':'application/json','x-forwarded-for':'test-ip',...headers},body:JSON.stringify(data)});}
let res=await handler.POST(request({}));assert.equal(res.status,422);
res=await handler.POST(request({...valid,website_confirm:'bot'}));assert.equal(res.status,422);
res=await handler.POST(request(valid,{origin:'https://unrelated.example'}));assert.equal(res.status,403);
assert.equal(calls.length,0);
res=await handler.POST(request(valid));assert.equal(res.status,200);assert.equal((await res.json()).accepted,true);
const cookie=res.headers.get('set-cookie');assert.ok(cookie.includes('HttpOnly'));assert.ok(cookie.includes('Max-Age=600'));
assert.equal(calls[0].url,'https://api.resend.com/emails');assert.equal(calls[0].options.headers['Idempotency-Key'],`enquiry-${valid.submissionId}`);
assert.deepEqual(JSON.parse(calls[0].options.body).to,['info@revboost.com']);assert.equal(JSON.parse(calls[0].options.body).reply_to,valid.email);
res=await receipt.GET(new NextRequest('http://localhost:3000/api/receipt',{headers:{cookie:cookie.split(';')[0]}}));assert.equal((await res.json()).accepted,true);
res=await receipt.GET(new NextRequest('http://localhost:3000/api/receipt',{headers:{cookie:'revboost_receipt=forged.invalid'}}));assert.equal((await res.json()).accepted,false);
res=await receipt.GET(new NextRequest('http://localhost:3000/api/receipt'));assert.equal((await res.json()).accepted,false);
providerStatus=503;res=await handler.POST(request(valid,{'x-forwarded-for':'failed-provider'}));assert.equal(res.status,502);assert.equal(res.headers.get('set-cookie'),null);
delete env.RESEND_API_KEY;res=await handler.POST(request(valid));assert.equal(res.status,503);env.RESEND_API_KEY='test-only';
providerStatus=200;for(let i=0;i<5;i++)assert.equal((await handler.POST(request(valid,{'x-forwarded-for':'limited-ip'}))).status,200);
assert.equal((await handler.POST(request(valid,{'x-forwarded-for':'limited-ip'}))).status,429);
console.log('PASS: validation, honeypot, origin, recipient/reply-to, provider acceptance/failure, idempotency header, signed receipt, tamper rejection, safe unconfigured mode and rate limiting. No email sent.');
