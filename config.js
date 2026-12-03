import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import * as F from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
export const CONFIG = {firebase:{apiKey:'AIzaSyCxfJph0R4urnps3X1d7S6Xmo10mzb80po',authDomain:'attendflow-19da7.firebaseapp.com',projectId:'attendflow-19da7',appId:'1:308315495014:web:e41586f38f8a253979aba7'},backend:'https://script.google.com/macros/s/AKfycbzgRmZFOi-VMmvKGkRzRBK9KYvyAV3SVebHV2bj27gA7EGaaCPu42n1VX12wN0si9k/exec',timezone:'Asia/Jakarta',timeout:25000};
export const auth=F.getAuth(initializeApp(CONFIG.firebase));
export {F};
export const ready=()=>auth.authStateReady();
export const uid=()=>crypto.randomUUID();
export const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const fmt=x=>x?new Intl.DateTimeFormat('id-ID',{dateStyle:'medium',timeStyle:'short',timeZone:CONFIG.timezone}).format(new Date(x)):'—';
export function returnURL(){const p=new URLSearchParams(location.search).get('return');try{const u=new URL(p||'main.html',location.href);if(u.origin===location.origin&&u.pathname===new URL('main.html',location.href).pathname)return u.href;}catch{}return new URL('main.html',location.href).href;}
export const loginURL=()=>`index.html?return=${encodeURIComponent(location.href)}`;
export async function api(action,payload={},opts={}){if(!CONFIG.backend.startsWith('https://script.google.com/'))throw Error('Atur URL Web App di config.js terlebih dahulu.');const requestId=opts.requestId||uid();const ctrl=new AbortController();const timer=setTimeout(()=>ctrl.abort(),CONFIG.timeout);try{const token=auth.currentUser?await auth.currentUser.getIdToken():'';const r=await fetch(CONFIG.backend,{method:'POST',headers:{'Content-Type':'text/plain;charset=UTF-8'},body:JSON.stringify({action,payload,requestId,organizationId:opts.org||'',attendanceToken:opts.token||'',idToken:token}),redirect:'follow',signal:ctrl.signal,credentials:'omit'});if(!r.ok)throw Error('HTTP '+r.status);const j=await r.json();if(!j.success){const e=Error(j.message);e.code=j.code;throw e;}return j.data;}catch(e){if(e.name==='AbortError')throw Error('Waktu respons habis. Untuk absensi, gunakan ID pengiriman yang sama.');throw e;}finally{clearTimeout(timer);}}
export function csv(name,rows){const safe=v=>{let s=String(v??'');if(/^[\s]*[=+@-]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"';};download(name,'\ufeff'+rows.map(r=>r.map(safe).join(',')).join('\r\n'),'text/csv;charset=utf-8');}
export function download(name,text,type='application/json'){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);}
