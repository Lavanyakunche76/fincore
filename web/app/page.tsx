"use client";
import {useRef,useState,FormEvent} from "react"; import {useQuery,useQueryClient} from "@tanstack/react-query"; import {z} from "zod";
import {API,api,money,User,Overview} from "../lib/api";
type S={token:string;user:User};
const fields=(e:FormEvent<HTMLFormElement>)=>{e.preventDefault();return Object.fromEntries(new FormData(e.currentTarget)) as Record<string,string>};
const tone:Record<string,string>={completed:"bg-emerald-50 text-mint",resolved:"bg-emerald-50 text-mint",pending_review:"bg-amber-50 text-amber-700",open:"bg-amber-50 text-amber-700",rejected:"bg-rose-50 text-rose-700"};
const Pill=({s}:{s:string})=><span className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${tone[s]}`}>{s.replace("_"," ")}</span>;
const Empty=({t}:{t:string})=><p className="py-8 text-center text-sm text-slate-500">{t}</p>;

export default function Page(){
 const [s,setS]=useState<S|null>(null),[err,setErr]=useState(""); const qc=useQueryClient();
 async function login(e:FormEvent<HTMLFormElement>){const f=fields(e);setErr("");try{setS(await api<S>("/login","",f));}catch(x){setErr((x as Error).message)}}
 if(!s) return <main className="grid min-h-screen lg:grid-cols-2">
  <section className="flex flex-col justify-between bg-ink p-10 text-white lg:p-16"><b className="text-xl">FinCore</b><h1 className="my-16 max-w-md text-4xl font-extrabold leading-tight lg:text-6xl">Every rupee, accounted for.</h1><p className="text-sm text-white/60">A practice platform. All money and accounts are simulated.</p></section>
  <form onSubmit={login} className="m-auto w-full max-w-sm space-y-4 p-8"><h2 className="text-2xl font-extrabold">Sign in</h2>
   <input className="input" name="email" type="email" aria-label="Email" defaultValue="customer@fincore.demo" required/><input className="input" name="password" type="password" aria-label="Password" defaultValue="fincore-demo" required/>
   {err&&<p role="alert" className="text-sm text-rose-700">{err}</p>}<button className="btn w-full">Sign in</button></form></main>;
 return <Dashboard s={s} out={()=>{qc.clear();setS(null)}}/>;
}

function Dashboard({s,out}:{s:S;out:()=>void}){
 const customer=s.user.role==="customer"; const [tab,setTab]=useState("Overview"),[msg,setMsg]=useState(""),[busy,setBusy]=useState(false); const qc=useQueryClient(), key=useRef({form:"",id:""});
 const q=useQuery({queryKey:["overview",s.user.id],queryFn:()=>api<Overview>("/overview",s.token)});
 async function send(path:string,body:unknown,ok:string,headers?:Record<string,string>){setBusy(true);setMsg("");try{await api(path,s.token,body,headers);await qc.invalidateQueries();setMsg(ok);return true}catch(x){setMsg((x as Error).message);return false}finally{setBusy(false)}}
 async function transfer(e:FormEvent<HTMLFormElement>){const el=e.currentTarget,f=fields(e);
  const r=z.object({beneficiaryId:z.string().min(1,"Choose a beneficiary."),amount:z.string().regex(/^\d+(\.\d{1,2})?$/,"Enter an amount like 250 or 250.50.")}).safeParse(f); if(!r.success)return setMsg(r.error.issues[0].message);
  const form=JSON.stringify(f); if(key.current.form!==form) key.current={form,id:crypto.randomUUID()};
  if(await send("/transfers",{beneficiaryId:f.beneficiaryId,amount:Math.round(+f.amount*100)},"Transfer submitted.",{"Idempotency-Key":key.current.id})){el.reset();key.current={form:"",id:""}}}
 const d=q.data; const tabs=["Overview",...(customer?["Transfer"]:[]),"Disputes","Assistant"];
 return <div className="min-h-screen md:grid md:grid-cols-[240px_1fr]">
  <nav className="flex gap-1 overflow-x-auto bg-ink p-4 text-white md:flex-col md:p-6"><b className="mr-4 text-xl md:mb-8">FinCore</b>
   {tabs.map(t=><button key={t} onClick={()=>{setTab(t);setMsg("")}} aria-current={tab===t} className={`rounded-xl px-4 py-3 text-left text-sm font-bold ${tab===t?"bg-cobalt":"text-white/70 hover:bg-white/10"}`}>{t}</button>)}
   <button onClick={out} className="px-4 py-3 text-left text-sm text-white/60 md:mt-auto">Sign out</button></nav>
  <main className="mx-auto w-full max-w-5xl space-y-6 p-5 md:p-10">
   <header><h1 className="text-3xl font-extrabold">{tab==="Overview"?`Hello, ${s.user.name.split(" ")[0]}`:tab}</h1><p className="text-sm capitalize text-slate-500">{customer?"Customer":`${s.user.role} operations`}. Simulated data only.</p></header>
   {msg&&<p role="status" className="rounded-xl bg-cobalt/10 p-4 text-sm font-semibold">{msg}</p>}
   {q.isLoading&&<Empty t="Loading your data…"/>}{q.error&&<div className="panel" role="alert">{q.error.message} <button className="ghost" onClick={()=>q.refetch()}>Retry</button></div>}
   {d&&tab==="Overview"&&<>
    <section className="rounded-3xl bg-gradient-to-br from-ink to-cobalt p-8 text-white"><p className="text-sm text-white/70">{customer?"Simulated available balance":"Simulated customer wallet balance"}</p><p className="text-4xl font-extrabold tabular-nums md:text-6xl">{money(d.balance)}</p>
     <dl className="mt-8 grid gap-4 border-t border-white/20 pt-5 sm:grid-cols-3">{d.report.map(r=><div key={r.status}><dt className="text-xs capitalize text-white/60">{r.status.replace("_"," ")}</dt><dd className="font-bold tabular-nums">{money(r.total)}</dd></div>)}</dl></section>
    <section className="panel"><h2 className="mb-2 text-lg font-extrabold">Transaction history</h2>{!d.txs.length&&<Empty t="No transfers yet."/>}
     {d.txs.map(t=><div key={t.id} className="flex flex-wrap items-center gap-3 border-t border-slate-100 py-4"><div className="mr-auto"><p className="font-bold">{t.to}</p><p className="text-xs text-slate-500">{t.id}, {new Date(t.at).toLocaleDateString("en-IN")}</p></div><Pill s={t.status}/><b className="w-32 text-right tabular-nums">{money(t.amount)}</b>
      {["analyst","finance","admin"].includes(s.user.role)&&t.status==="pending_review"&&["completed","rejected"].map(v=><button key={v} disabled={busy} className="ghost" onClick={()=>send(`/transfers/${t.id}/review`,{decision:v},`Transfer ${v}.`)}>{v==="completed"?"Approve":"Reject"}</button>)}</div>)}</section></>}
   {d&&tab==="Transfer"&&<div className="grid gap-6 lg:grid-cols-2">
    <form onSubmit={transfer} noValidate className="panel space-y-4"><h2 className="font-extrabold">Send simulated money</h2><select className="input" name="beneficiaryId" aria-label="Beneficiary"><option value="">Choose a beneficiary</option>{d.beneficiaries.map(b=><option key={b.id} value={b.id}>{b.name} ({b.account})</option>)}</select>
     <input className="input" name="amount" inputMode="decimal" aria-label="Amount in rupees" placeholder="Amount in ₹"/><p className="text-xs text-slate-500">Transfers above ₹50,000 are held for review.</p><button className="btn w-full" disabled={busy}>Send money</button></form>
    <form onSubmit={async e=>{const el=e.currentTarget;if(await send("/beneficiaries",fields(e),"Beneficiary added."))el.reset()}} className="panel space-y-4"><h2 className="font-extrabold">Add a beneficiary</h2><input className="input" name="name" placeholder="Name" aria-label="Name"/><input className="input" name="account" placeholder="SIM-12345" aria-label="Simulated account"/><button className="btn w-full" disabled={busy}>Add beneficiary</button></form></div>}
   {d&&tab==="Disputes"&&<>{customer&&<form onSubmit={async e=>{const el=e.currentTarget;if(await send("/disputes",fields(e),"Dispute raised."))el.reset()}} className="panel space-y-4"><select className="input" name="txId" aria-label="Transfer">{d.txs.filter(t=>t.status==="completed").map(t=><option key={t.id} value={t.id}>{t.id} to {t.to}, {money(t.amount)}</option>)}</select><textarea className="input" name="reason" placeholder="What went wrong?" aria-label="Reason"/><button className="btn" disabled={busy}>Raise dispute</button></form>}
    <section className="panel">{!d.disputes.length&&<Empty t="No disputes."/>}{d.disputes.map(x=><div key={x.id} className="flex items-center gap-3 py-3"><p className="mr-auto text-sm"><b>{x.txId}</b> {x.reason}</p><Pill s={x.status}/>{!customer&&x.status==="open"&&<button className="ghost" onClick={()=>send(`/disputes/${x.id}/resolve`,{},"Dispute resolved.")}>Resolve</button>}</div>)}</section></>}
   <div hidden={tab!=="Assistant"}><Assistant token={s.token}/></div>
  </main></div>;
}

function Assistant({token}:{token:string}){
 const [log,setLog]=useState<{q:string;a:string}[]>([]),[busy,setBusy]=useState(false),[note,setNote]=useState(""); const ctl=useRef<AbortController|null>(null);
 async function ask(e:FormEvent<HTMLFormElement>){const el=e.currentTarget,{question}=fields(e); if(!question.trim())return; el.reset(); setBusy(true); setNote("");
  const i=log.length, set=(a:string)=>setLog(l=>l.map((m,n)=>n===i?{...m,a}:m)); setLog(l=>[...l,{q:question,a:""}]); ctl.current=new AbortController(); let a="";
  try{const r=await fetch(`${API}/api/v1/assistant`,{method:"POST",signal:ctl.current.signal,headers:{"content-type":"application/json",authorization:`Bearer ${token}`},body:JSON.stringify({question})}); if(!r.ok||!r.body)throw new Error();
   const reader=r.body.getReader(),dec=new TextDecoder(); for(;;){const {done,value}=await reader.read(); if(done)break; a+=dec.decode(value,{stream:true}); set(a)}}
  catch{set(ctl.current.signal.aborted?a+" (stopped)":"The assistant is unavailable. Your dashboard still works.")}finally{setBusy(false)}}
 const rate=(helpful:boolean,correction?:string)=>api("/feedback",token,{helpful,correction}).then(()=>setNote("Feedback saved.")).catch(x=>setNote(x.message));
 return <section className="panel space-y-4">{!log.length&&<Empty t="Ask “Which transfers are pending?”"/>}
  <div aria-live="polite" className="space-y-4">{log.map((m,i)=><div key={i} className="space-y-2"><p className="ml-auto w-fit rounded-2xl bg-cobalt px-4 py-2 text-sm text-white">{m.q}</p><p className="rounded-2xl bg-paper p-4 text-sm leading-6">{m.a||"Thinking…"}</p></div>)}</div>
  {log.length>0&&!busy&&<div className="flex flex-wrap items-center gap-2"><button className="ghost" onClick={()=>rate(true)}>Helpful</button><button className="ghost" onClick={()=>{const c=prompt("What should the answer say?");if(c)rate(false,c.slice(0,500))}}>Correct answer</button><span className="text-xs">{note}</span></div>}
  <form onSubmit={ask} className="flex gap-2"><input className="input" name="question" aria-label="Question" maxLength={500} placeholder="Ask about your transfers"/>{busy?<button type="button" className="btn" onClick={()=>ctl.current?.abort()}>Stop</button>:<button className="btn">Ask</button>}</form></section>;
}
