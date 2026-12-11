'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { initialDatabase } from '@/data/mock';
import type { Collection, DemoDatabase, Entity, BusinessSettings } from '@/types/entities';
export const STORAGE_KEY='botanik-kerem-demo-v1';
export function newId(prefix='demo') { return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2,8)}`; }
export function formatMoney(amount=0) { return new Intl.NumberFormat('tr-TR',{style:'currency',currency:'TRY',maximumFractionDigits:0}).format(amount); }
export function formatDate(date?:string) { if(!date)return '—'; const parts=date.slice(0,10).split('-'); return parts.length===3?`${parts[2]}.${parts[1]}.${parts[0]}`:date; }
export function financialTotals(db:Pick<DemoDatabase,'organizations'|'payments'|'expenses'>) {
 const contracted=db.organizations.filter(o=>o.status!=='İptal Edildi').reduce((s,o)=>s+(o.amount ?? 0),0);
 const collected=db.payments.reduce((s,p)=>s+(p.amount ?? 0),0);
 const expenses=db.expenses.reduce((s,e)=>s+(e.amount ?? 0),0);
 return {contracted,collected,expenses,remaining:contracted-collected,net:collected-expenses,deposit:db.payments.filter(p=>p.name==='Kapora').reduce((s,p)=>s+(p.amount ?? 0),0)};
}
export function paidFor(db:Pick<DemoDatabase,'payments'>,organizationId:string) { return db.payments.filter(p=>p.organizationId===organizationId).reduce((s,p)=>s+(p.amount ?? 0),0); }
export function hasConflict(events:Entity[],event:Entity) { return events.some(o=>o.id!==event.id&&o.status!=='İptal Edildi'&&o.date===event.date&&o.venue===event.venue&&(o.time ?? '00:00')<(event.endTime ?? '23:59')&&(o.endTime ?? '23:59')>(event.time ?? '00:00')); }
export function renderContract(template:string,event:Entity,db:DemoDatabase) {
 const customer=db.customers.find(c=>c.id===event.customerId);
 const packageItem=db.packages.find(p=>p.id===event.packageId);
 const values:Record<string,string>={business_name:db.business.name,business_address:db.business.address,customer_name:customer?.name ?? '—',customer_phone:customer?.phone ?? '—',organization_type:event.type ?? '',organization_date:formatDate(event.date),start_time:event.time ?? '',end_time:event.endTime ?? '',guest_count:String(event.guests ?? 0),services:packageItem?.services?.join(', ') ?? '',total_amount:formatMoney(event.amount),deposit:formatMoney(db.payments.filter(p=>p.organizationId===event.id&&p.name==='Kapora').reduce((s,p)=>s+(p.amount ?? 0),0)),remaining_amount:formatMoney((event.amount ?? 0)-paidFor(db,event.id)),payment_deadline:formatDate(event.date),special_conditions:event.notes ?? 'Görüşmede belirlenecektir.'};
 return template.replace(/\{\{(\w+)\}\}/g,(_match,key:string)=>values[key] ?? `{{${key}}}`);
}
interface DemoContextValue { db:DemoDatabase; ready:boolean; save:(collection:Collection,item:Entity)=>void; remove:(collection:Collection,id:string)=>void; setBusiness:(settings:BusinessSettings)=>void; reset:()=>void }
const DemoContext=createContext<DemoContextValue | null>(null);
export function DemoProvider({children}:{children:ReactNode}) {
 const [db,setDb]=useState<DemoDatabase>(initialDatabase); const [ready,setReady]=useState(false);
 useEffect(()=>{try{const saved=localStorage.getItem(STORAGE_KEY);if(saved){const parsed=JSON.parse(saved) as Partial<DemoDatabase>;setDb({...initialDatabase,...parsed});}}catch{/* Retain seed data if browser storage is unavailable. */}setReady(true);},[]);
 useEffect(()=>{if(ready){try{localStorage.setItem(STORAGE_KEY,JSON.stringify(db));}catch{/* Demo remains interactive when storage is full. */}}},[db,ready]);
 const save=(collection:Collection,item:Entity)=>setDb(prev=>({...prev,[collection]:prev[collection].some(row=>row.id===item.id)?prev[collection].map(row=>row.id===item.id?item:row):[item,...prev[collection]],activity:collection==='activity'?prev.activity:[{id:newId('log'),name:`${item.name} kaydedildi`,status:'Tamamlandı',date:new Date().toISOString().slice(0,10)},...prev.activity].slice(0,50)}));
 const remove=(collection:Collection,id:string)=>setDb(prev=>({...prev,[collection]:prev[collection].filter(row=>row.id!==id)}));
 return <DemoContext.Provider value={{db,ready,save,remove,setBusiness:settings=>setDb(prev=>({...prev,business:settings})),reset:()=>setDb(initialDatabase)}}>{children}</DemoContext.Provider>;
}
export function useDemo(){const value=useContext(DemoContext);if(!value)throw new Error('DemoProvider is required');return value;}
export function exportCsv(filename:string,rows:Record<string,string|number>[]) { if(!rows.length)return; const first=rows[0];if(!first)return; const keys=Object.keys(first); const escape=(v:string|number)=>`"${String(v).replaceAll('"','""')}"`;const data='\uFEFF'+[keys.map(escape).join(';'),...rows.map(row=>keys.map(key=>escape(row[key] ?? '')).join(';'))].join('\r\n');const url=URL.createObjectURL(new Blob([data],{type:'text/csv;charset=utf-8;'}));const a=document.createElement('a');a.href=url;a.download=filename;a.click();URL.revokeObjectURL(url); }
