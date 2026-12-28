export const API=process.env.NEXT_PUBLIC_API_URL||"http://localhost:4000";
export type User={id:string;name:string;role:string};
export type Tx={id:string;to:string;amount:number;status:string;at:string};
export type Overview={balance:number;txs:Tx[];beneficiaries:{id:string;name:string;account:string}[];disputes:{id:string;txId:string;reason:string;status:string}[];report:{status:string;total:number}[]};
export const money=(p:number)=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR"}).format(p/100);
export async function api<T>(path:string,token:string,body?:unknown,headers:Record<string,string>={}):Promise<T>{
 const r=await fetch(`${API}/api/v1${path}`,{method:body?"POST":"GET",headers:{"content-type":"application/json",authorization:`Bearer ${token}`,...headers},body:body?JSON.stringify(body):undefined});
 const d=await r.json().catch(()=>({})); if(!r.ok) throw new Error(d.error?.message||"Request failed. Try again."); return d;}
