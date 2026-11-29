import {NextRequest,NextResponse} from 'next/server';
import {createHmac,timingSafeEqual} from 'node:crypto';
export const runtime='nodejs';
export async function GET(request:NextRequest){const raw=request.cookies.get('revboost_receipt')?.value;let accepted=false;try{const [payload,sig]=(raw||'').split('.');if(payload&&sig&&process.env.RECEIPT_SECRET){const expected=createHmac('sha256',process.env.RECEIPT_SECRET).update(payload).digest();const actual=Buffer.from(sig,'base64url');if(actual.length===expected.length&&timingSafeEqual(actual,expected)){const data=JSON.parse(Buffer.from(payload,'base64url').toString());accepted=typeof data.accepted==='string'&&data.exp>Date.now();}}}catch{}return NextResponse.json({accepted},{headers:{'Cache-Control':'no-store'}});}
