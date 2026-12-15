/* Gezimod shared print preview v1: no requests, no source mutation. */
(function(){
'use strict';
if(window.gmTourPrintV1)return;window.gmTourPrintV1=true;
function get(id){return document.getElementById(id)||document.getElementById('#'+id);}
function clean(source){
 var clone=source.cloneNode(true);
 clone.querySelectorAll('.gm-d-day > summary > b,.moreProgram').forEach(function(e){e.remove();});
 clone.querySelectorAll('script,style,iframe,form,input,select,textarea,img,video,audio,svg,canvas,object,embed,.gm-fold-icon').forEach(function(e){e.remove();});
 [clone].concat(Array.from(clone.querySelectorAll('*'))).forEach(function(e){
 Array.from(e.attributes).forEach(function(a){if(!['colspan','rowspan'].includes(a.name))e.removeAttribute(a.name);});
 if(e.tagName==='DETAILS')e.setAttribute('open','');
 if(e.tagName==='BUTTON'){var span=document.createElement('span');span.textContent=e.textContent;e.replaceWith(span);}
 });return clone;
}
document.addEventListener('click',function(event){
 var a=event.target.closest&&event.target.closest('a[href]');if(!a)return;
 var url;try{url=new URL(a.href,location.href);}catch(_){return;}
 if(url.origin!==location.origin||url.searchParams.get('s')!=='turprogrami')return;
 var program=get('tourProgram');if(!program||!program.textContent.trim())return;
 event.preventDefault();event.stopImmediatePropagation();
 var old=document.getElementById('gm-print-preview');if(old)old.remove();
 var frame=document.createElement('iframe');frame.id='gm-print-preview';frame.title='Tur programı yazdırma önizlemesi';frame.setAttribute('style','position:fixed!important;inset:0!important;width:100%!important;height:100%!important;border:0!important;z-index:2147483647!important;background:white!important;');
 var html=document.implementation.createHTMLDocument('Gezimod — Tur Programı');
 html.documentElement.lang='tr';
 var meta=html.createElement('meta');meta.name='viewport';meta.content='width=device-width,initial-scale=1';html.head.append(meta);
 var style=html.createElement('style');style.textContent='.brand{display:flex;align-items:center;justify-content:space-between;gap:20px;border-bottom:3px solid #0877d8;padding-bottom:20px;margin-bottom:24px}.brand img{max-width:45%;height:auto;object-fit:contain}.brand span{font-size:13px;font-weight:bold;letter-spacing:2px;color:#0877d8}section>div>h3,section>section>h3,section>details>summary{background:#edf5fc;padding:10px 14px;border-left:4px solid #0877d8}summary{pointer-events:none}body{font:15px/1.6 Arial,sans-serif;color:#173c59;margin:0;background:#edf5fc}nav{position:sticky;top:0;background:#fff;padding:14px;display:flex;gap:12px;border-bottom:1px solid #cbdced}button{background:#0877d8;color:#fff;border:0;border-radius:8px;padding:12px 18px;font:inherit;cursor:pointer}main{max-width:850px;margin:20px auto;background:#fff;padding:28px}h1{font-size:24px}h2,h3,summary{font-weight:bold;color:#173c59}section{margin:25px 0}summary{margin:14px 0}table{border-collapse:collapse;width:100%}td,th{border:1px solid #ccc;padding:6px}p,li,td{overflow-wrap:anywhere}details>summary{list-style:none}h1,h2,h3,summary{break-after:avoid} @media(max-width:600px){main{padding:16px;margin:0}}@media print{@page{margin:16mm}body{background:#fff;color:#000;font-size:11pt}nav{display:none}main{max-width:none;margin:0;padding:0}a{color:inherit;text-decoration:none}details{display:block}details>*{display:block}li{display:list-item}}';html.head.append(style);
 var nav=html.createElement('nav');nav.innerHTML='<button type="button" id="print">Yazdır / PDF kaydet</button><button type="button" id="close">Tura dön</button>';html.body.append(nav);
 var main=html.createElement('main');var brand=html.createElement('header');brand.className='brand';var logo=html.createElement('img');logo.src=new URL('/site/resim/logo.png',location.origin).href;logo.alt='Gezimod';logo.width=199;logo.height=47;brand.append(logo);var label=html.createElement('span');label.textContent='TUR PROGRAMI';brand.append(label);main.append(brand);var title=html.createElement('h1');title.textContent=document.querySelector('h1')?.textContent||'Tur Programı';main.append(title);
 var source=html.createElement('p');source.textContent='Gezimod • '+location.origin+location.pathname;main.append(source);
 var seen=[];['tourProgram','gm-extra-tours','gm-d-services','tourNotes'].forEach(function(id){var el=get(id);if(!el||seen.some(function(p){return p.contains(el);}))return;seen.push(el);var section=html.createElement('section');section.append(clean(el));main.append(section);});
 html.body.append(main);frame.srcdoc='<!doctype html>'+html.documentElement.outerHTML;
 frame.addEventListener('load',function(){var doc=frame.contentDocument;doc.getElementById('print').onclick=function(){frame.contentWindow.focus();frame.contentWindow.print();};doc.getElementById('close').onclick=function(){frame.remove();a.focus({preventScroll:true});};doc.addEventListener('keydown',function(e){if(e.key==='Escape')frame.remove();});});document.body.append(frame);
},true);
})();
