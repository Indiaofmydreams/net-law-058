(()=>{const K='netlaw058-theme',d=document.documentElement,OK=['navy','blue','aqua','purple','magenta','midnight','ruby','graphite','twilight'],NM={navy:'Lavender',blue:'Ocean',aqua:'Mint',purple:'Violet',magenta:'Blush',midnight:'Midnight HC',ruby:'Ruby HC',graphite:'Graphite HC'};
let t={};try{t=JSON.parse(localStorage.getItem(K)||'{}')}catch{}
const say=m=>window.announce&&window.announce(m),mode=()=>t.m||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
const btn=document.getElementById('pal-btn'),pop=document.getElementById('pal-pop'),mb=document.getElementById('mode-btn');
if(pop)[['navy','Lavender'],['blue','Ocean'],['aqua','Mint'],['purple','Violet'],['magenta','Blush'],['midnight','Midnight HC'],['ruby','Ruby HC'],['graphite','Graphite HC']].forEach(([s,n])=>{if(!pop.querySelector('[data-s="'+s+'"]')){const o=document.createElement('button');o.className='sw-opt';o.dataset.s=s;o.setAttribute('aria-pressed','false');o.innerHTML='<i></i>'+n;pop.appendChild(o)}});
if(pop)pop.querySelectorAll('.sw-opt').forEach(o=>{const n=NM[o.dataset.s];if(n){const i=o.querySelector('i');o.textContent='';if(i)o.appendChild(i);o.appendChild(document.createTextNode(n))}});
const apply=()=>{d.dataset.scheme=OK.includes(t.s)?t.s:'navy';d.dataset.mode=mode();document.querySelectorAll('.sw-opt').forEach(b=>b.setAttribute('aria-pressed',b.dataset.s===d.dataset.scheme));if(mb){const dk=d.dataset.mode==='dark';mb.setAttribute('aria-label',dk?'Switch to light mode':'Switch to dark mode');mb.title=dk?'Light mode':'Dark mode'}};
const save=()=>{try{localStorage.setItem(K,JSON.stringify(t))}catch{}};
const close=back=>{if(!pop||pop.hidden)return;pop.hidden=true;btn.setAttribute('aria-expanded','false');if(back)btn.focus()};
if(btn&&pop){btn.onclick=()=>{const o=pop.hidden;pop.hidden=!o;btn.setAttribute('aria-expanded',String(o));if(o){const c=pop.querySelector('[aria-pressed=true]')||pop.querySelector('.sw-opt');c&&c.focus()}};
pop.querySelectorAll('.sw-opt').forEach(b=>b.onclick=()=>{t.s=b.dataset.s;save();apply();say(NM[t.s]+' theme selected');close(true)});
document.addEventListener('click',e=>{if(!pop.hidden&&!pop.contains(e.target)&&!btn.contains(e.target))close(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')close(true)})}
if(mb)mb.onclick=()=>{t.m=d.dataset.mode==='dark'?'light':'dark';save();apply();say(t.m==='dark'?'Dark mode on':'Light mode on')};
apply();})();
/* "All exams" button: a bold pill back to the main landing page on every UGC NET page. Sits in the text-size strip where that exists, otherwise in a slim bar above the header. Styled in theme.css (.nl-allexams, #nl-back). */
(function(){var ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v10h13V10"/></svg>';
function mk(){var a=document.createElement('a');a.className='nl-allexams';a.href='/';a.setAttribute('aria-label','Back to all exams');a.innerHTML=ICON+'<span>All exams</span>';return a}
function inBar(){try{if(document.querySelector('.nl-allexams'))return true;var b=document.getElementById('a11y-bar');if(b){b.insertBefore(mk(),b.firstChild);return true}}catch(e){return true}return false}
function ownBar(){try{if(document.querySelector('.nl-allexams'))return;var h=document.querySelector('header.site-header')||document.querySelector('header');if(!h||!h.parentNode)return;var bar=document.createElement('div');bar.id='nl-back';bar.setAttribute('role','navigation');bar.setAttribute('aria-label','Switch exam');bar.appendChild(mk());var c=document.createElement('span');c.className='nl-back-ctx';c.textContent='UGC NET \u00b7 Paper 1 & Law 058';bar.appendChild(c);h.parentNode.insertBefore(bar,h)}catch(e){}}
function run(){if(document.querySelector('script[src*="accessibility.js"]')){var n=0;(function t(){if(inBar())return;if(++n>6)return ownBar();setTimeout(t,120)})()}else if(!inBar())ownBar()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run()})();
/* Recent pages: remembers the last few NET pages opened (this browser only) so the landing page launcher can offer "Continue". */
(function(){try{var p=location.pathname;if(p==='/'||/^\/(index|offline)\.html$/.test(p)||!document.querySelector('.site-header'))return;
var t=(document.title||'').replace(/\s*[|\u2013\u2014-]\s*(NET Law-Verse|netlawverse[^|]*)\s*$/i,'').replace(/\s+/g,' ').trim();if(!t)return;if(t.length>64)t=t.slice(0,62).replace(/\s+\S*$/,'')+'\u2026';
var K='nl-ln-recent',a=JSON.parse(localStorage.getItem(K)||'[]');if(!Array.isArray(a))a=[];
a=a.filter(function(x){return x&&x.u!==p});a.unshift({u:p,t:t,d:Date.now()});localStorage.setItem(K,JSON.stringify(a.slice(0,6)))}catch(e){}})();
