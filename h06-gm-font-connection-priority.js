(function(){
'use strict';
if(document.documentElement.dataset.gmDateCopy)return;
document.documentElement.dataset.gmDateCopy='1';
function clean(v){return String(v||'').split('').map(function(c){return c.charCodeAt(0)<=32||c.charCodeAt(0)===160?' ':c;}).join('').replace(/[ ]+/g,' ').trim();}
function text(el,sel){var n=el.querySelector(sel);return clean(n&&n.textContent);}
function price(row){
 var p=row.querySelector('.tour-price');if(!p)return '';
 var a=text(p,'.a'),b=text(p,'.b'),c=text(p,'.c');
 if(/^[0-9]+$/.test(a)&&/^[.,][0-9]{2}$/.test(b))return Number(a+'.'+b.slice(1)).toLocaleString('tr-TR',{minimumFractionDigits:2,maximumFractionDigits:2})+(c?' '+c:'');
 return clean(p.textContent).replace(/^[ ]*-[ ]*/, '');
}
function rowText(row){var date=text(row,'.tour-date'),p=price(row),note=text(row,'.available-limit');return date+(p?' | '+p:'')+(note?String.fromCharCode(10)+note:'');}
function listText(list){return Array.from(list.querySelectorAll('li')).filter(function(r){return r.querySelector('.tour-date');}).map(rowText).join(String.fromCharCode(10,10));}
function fallback(value){var area=document.createElement('textarea');area.value=value;area.style.cssText='position:fixed;top:10px;left:10px;width:1px;height:1px;opacity:0';document.body.appendChild(area);var focus=document.activeElement;area.focus({preventScroll:true});area.select();var ok=document.execCommand('copy');area.remove();if(focus)focus.focus({preventScroll:true});if(!ok)throw Error('copy');}
function setup(){document.querySelectorAll('.selectbox-result-container').forEach(function(box){
 if(box.dataset.gmCopyReady||!box.querySelector('li .tour-date'))return;
 box.dataset.gmCopyReady='1';
 var wrap=document.createElement('div');wrap.className='gm-date-copy-tools';
 var btn=document.createElement('button');btn.type='button';btn.className='gm-date-copy-button';btn.textContent='Tarih ve fiyatları kopyala';
 var status=document.createElement('span');status.className='gm-date-copy-status';status.setAttribute('role','status');
 btn.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();var value=listText(box);if(!value)return;var h=document.querySelector('h1');if(h)value=clean(h.textContent)+String.fromCharCode(10,10)+value;
 var job=navigator.clipboard&&window.isSecureContext?navigator.clipboard.writeText(value):Promise.resolve().then(function(){fallback(value);});
 job.then(function(){status.textContent='Kopyalandı';}).catch(function(){try{fallback(value);status.textContent='Kopyalandı';}catch(err){status.textContent='Kopyalanamadı. Listeyi seçerek kopyalayabilirsiniz.';}});
 });wrap.append(btn,status);box.after(wrap);
 });}
function start(){setup();var pending=false;new MutationObserver(function(){if(pending)return;pending=true;requestAnimationFrame(function(){pending=false;setup();});}).observe(document.body,{childList:true,subtree:true});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
