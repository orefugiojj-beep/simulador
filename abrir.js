'use strict';
{
const $=i=>document.getElementById(i),SAL='8acd361a0e0c24c6a6aef5e17cd299c8',ITER=600000;
// A chave fica guardada neste aparelho, sem poder ser extraída, para o código só ser pedido uma vez.
const bd=()=>new Promise((ok,no)=>{const r=indexedDB.open('simulador',1);r.onupgradeneeded=()=>r.result.createObjectStore('k');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const kv=async(m,f)=>{const d=await bd();try{return await new Promise((ok,no)=>{const t=d.transaction('k',m),r=f(t.objectStore('k'));t.oncomplete=()=>ok(r.result);t.onerror=t.onabort=()=>no(t.error)})}finally{d.close()}};
const hex=h=>new Uint8Array(h.match(/../g).map(x=>parseInt(x,16)));
async function chave(cod){const b=await crypto.subtle.importKey('raw',new TextEncoder().encode(cod),'PBKDF2',false,['deriveKey']);
 return crypto.subtle.deriveKey({name:'PBKDF2',salt:hex(SAL),iterations:ITER,hash:'SHA-256'},b,{name:'AES-GCM',length:256},false,['decrypt'])}
let bin;
const conteudo=async()=>bin??=await fetch('conteudo.bin').then(r=>{if(!r.ok)throw Error('rede');return r.arrayBuffer()});
async function abrir(k){const b=await conteudo();let t;
 try{t=await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},k,b.slice(12))}catch{throw Error('codigo')}
 const d=JSON.parse(new TextDecoder().decode(t)),s=document.createElement('style');s.textContent=d.css;document.head.append(s);
 $('porta').remove();document.body.insertAdjacentHTML('beforeend',d.html);
 const u=URL.createObjectURL(new Blob([d.js],{type:'text/javascript'})),j=document.createElement('script');
 j.onload=()=>{URL.revokeObjectURL(u);const y=$('sync');if(y)y.textContent='O progresso fica guardado só neste aparelho.';
  const f=document.createElement('button');f.id='fechar-app';f.textContent='Pedir o código outra vez neste aparelho';f.onclick=async()=>{await kv('readwrite',o=>o.delete('chave'));location.reload()};y?.after(f)};
 j.src=u;document.body.append(j);navigator.storage?.persist?.().catch(()=>{})}
$('f').onsubmit=async e=>{e.preventDefault();const cod=$('c').value.toUpperCase().replace(/[^A-Z0-9]/g,'');if(!cod)return;
 $('b').disabled=true;$('m').textContent='A abrir…';
 try{await conteudo();const k=await chave(cod);await abrir(k);await kv('readwrite',o=>o.put(k,'chave')).catch(()=>{})}
 catch(x){if($('m')){$('m').textContent=x.message==='codigo'?'Código errado. Confirma as letras e os números.':'Não consegui abrir. Liga-te à Internet e tenta outra vez.';$('b').disabled=false}}};
(async()=>{const k=await kv('readonly',o=>o.get('chave')).catch(()=>null);
 if(k)try{await abrir(k);return}catch{}
 const p=$('porta');if(!p)return;p.hidden=false;
 const ios=/iP(hone|ad|od)/.test(navigator.userAgent),app=navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;
 $('instalar').hidden=!(ios&&!app)})();
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{const r=$('rede');if(r)r.textContent='Pronto para funcionar sem Internet.'}).catch(()=>{});
}
