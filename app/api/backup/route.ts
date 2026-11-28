import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { verifySession, SESSION_COOKIE } from '@/lib/auth'
import { getCatalog,saveCatalog,getTestimonials,saveTestimonials,getSettings,saveSettings,getFinance,saveFinance } from '@/lib/store'
async function authorized(){const store=await cookies();return verifySession(store.get(SESSION_COOKIE)?.value)}
export async function GET(){
 if(!(await authorized()))return NextResponse.json({error:'Unauthorized'},{status:401})
 const [catalog,testimonials,settings,finance]=await Promise.all([getCatalog(),getTestimonials(),getSettings(),getFinance()])
 return NextResponse.json({version:1,exportedAt:new Date().toISOString(),catalog,testimonials,settings,finance})
}
export async function POST(req:Request){
 if(!(await authorized()))return NextResponse.json({error:'Unauthorized'},{status:401})
 const body=await req.json().catch(()=>null)
 if(!body||body.version!==1||!Array.isArray(body.catalog)||!Array.isArray(body.testimonials)||!Array.isArray(body.finance)||!body.settings||typeof body.settings!=='object')return NextResponse.json({error:'Format backup tidak valid'},{status:400})
 const catalogOk=body.catalog.every((x:any)=>x&&typeof x.id==='string'&&typeof x.title==='string'&&typeof x.description==='string'&&typeof x.price==='string'&&Array.isArray(x.images)&&['available','sold'].includes(x.status))
 const testimonialsOk=body.testimonials.every((x:any)=>x&&typeof x.id==='string'&&typeof x.name==='string'&&typeof x.text==='string'&&Number.isInteger(x.rating))
 const financeOk=body.finance.every((x:any)=>x&&typeof x.id==='string'&&['income','expense'].includes(x.type)&&Number.isSafeInteger(x.amount)&&x.amount>0&&typeof x.date==='string')
 const settingsOk=['siteName','waNumber','waChannel'].every(k=>typeof body.settings[k]==='string')
 if(!catalogOk||!testimonialsOk||!financeOk||!settingsOk)return NextResponse.json({error:'Isi backup tidak lolos validasi. Tidak ada data yang diubah.'},{status:400})
 await Promise.all([saveCatalog(body.catalog),saveTestimonials(body.testimonials),saveSettings(body.settings),saveFinance(body.finance)])
 return NextResponse.json({ok:true})
}
