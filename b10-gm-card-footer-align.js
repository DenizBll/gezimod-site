(function(){
'use strict';
if(location.pathname!=='/'&&location.pathname!=='/index.php')return;
if(location.search&&location.search!=='?')return;
var dataElement=document.getElementById('gm-sales-data');
if(!dataElement)return;
function readData(text){var value=JSON.parse(text);if(Array.isArray(value))return value;if(value.encoding!=='base64-utf8')throw new Error('Unknown data format');var bytes=Uint8Array.from(atob(value.payload),function(c){return c.charCodeAt(0);});return JSON.parse(new TextDecoder().decode(bytes));}
var batch;try{batch=readData(dataElement.textContent);}catch(e){return;}
var timeFormat=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Istanbul',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
function minuteOf(at){var parts=timeFormat.format(new Date(at)).split(':');return Number(parts[0])*60+Number(parts[1]);}
function rotationSlot(data,now){var start=Date.parse(data.startsAt)||Date.parse(data.scannedAt);return Math.max(0,Math.floor((now-start)/(180*60000)));}
function selectSales(data,now){
var seen={},tours={},chosen=[];
var available=data.records.filter(function(r){var key=String(r.saleId||r.at+r.url);if(seen[key])return false;seen[key]=true;return Date.parse(r.at)<=now&&Number.isInteger(r.rooms)&&r.rooms>0&&typeof r.url==='string'&&r.url.charAt(0)==='/'&&r.url.charAt(1)!=='/';}).sort(function(a,b){return Date.parse(b.at)-Date.parse(a.at);}).slice(0,30);
function add(r){if(r&&!tours[r.url]){tours[r.url]=true;chosen.push(r);}}
available.slice(0,2).forEach(add);var rest=available.filter(function(r){return !tours[r.url];}),offset=rest.length?(rotationSlot(data,now)*5)%rest.length:0;
for(var i=0;i<rest.length&&chosen.length<7;i++)add(rest[(offset+i)%rest.length]);
return chosen.sort(function(a,b){return Date.parse(b.at)-Date.parse(a.at);});
}
var slot,row,balkan,brit,lastSignature='';
function render(){
if(!slot)return;
var now=Date.now();var shown=selectSales(batch,now),wanted=String(rotationSlot(batch,now));
var signature=wanted+':'+JSON.stringify(shown);if(signature===lastSignature)return;
var card=document.createElement('section');card.id='gm-recent-sales';card.setAttribute('aria-labelledby','gm-sales-title');card.dataset.scannedAt=String(wanted);
var title=document.createElement('h2');title.id='gm-sales-title';title.textContent='Son Satılan Turlar';card.appendChild(title);
var list=document.createElement('ul');card.appendChild(list);
if(!shown.length){var empty=document.createElement('li');empty.className='gm-sales-empty';empty.textContent='Gösterilecek rezervasyon bulunmuyor.';list.appendChild(empty);}
shown.forEach(function(r){
var li=document.createElement('li'),a=document.createElement('a');a.className='gm-sale-link';a.href=r.url;a.title=r.name+' — Turu incele';
var icon=document.createElement('i');icon.className='fa fa-bed gm-sale-bed';icon.setAttribute('aria-hidden','true');a.appendChild(icon);
var content=document.createElement('span');content.className='gm-sale-content';
var name=document.createElement('span');name.className='gm-sale-name';name.textContent=r.name;content.appendChild(name);
var cta=document.createElement('span');cta.className='gm-sale-cta';cta.textContent='Turu incele →';content.appendChild(cta);
var meta=document.createElement('span');meta.className='gm-sale-meta';
var rooms=document.createElement('span');rooms.className='gm-sale-rooms';rooms.textContent=r.rooms+' oda rezervasyon alındı';meta.appendChild(rooms);
content.appendChild(meta);a.appendChild(content);li.appendChild(a);list.appendChild(li);
});
var previous=document.getElementById('gm-recent-sales');if(previous)previous.replaceWith(card);else slot.insertBefore(card,balkan);
balkan.hidden=true;slot.classList.add('gm-sales-slot');brit.parentElement.classList.add('gm-sales-replaced');
[['dubai-turlari','gm-sales-dubai'],['misir-turlari','gm-sales-egypt'],['japonya-turlari','gm-sales-japan'],['uzakdogu-turlari','gm-sales-fareast']].forEach(function(pair){var a=row.querySelector('a[href="'+pair[0]+'"]');if(a)a.parentElement.classList.add(pair[1]);});
row.classList.add('gm-sales-grid');var campaign=row.parentElement.querySelector('section.campaign-area');if(campaign&&campaign.parentElement===row.parentElement){row.parentElement.insertBefore(row,campaign);campaign.style.marginTop='30px';}lastSignature=signature;
}
function init(){
balkan=Array.prototype.filter.call(document.querySelectorAll('a[href="balkan-turlari"],a[href="/balkan-turlari"]'),function(a){return a.querySelector('.cat-box');})[0];if(!balkan)return;
slot=balkan.parentElement;row=slot.parentElement;brit=row.querySelector('a[href="buyuk-britanya-turlari"],a[href="/buyuk-britanya-turlari"]');if(!brit||row.children.length!==6){slot=null;return;}
render();setInterval(render,1000);
document.addEventListener('visibilitychange',function(){if(!document.hidden)render();});
setInterval(function(){
fetch('/?gm_sales_refresh='+Date.now(),{cache:'no-store',credentials:'omit'}).then(function(response){if(!response.ok)throw new Error('Sales refresh unavailable');return response.text();}).then(function(html){var doc=new DOMParser().parseFromString(html,'text/html'),node=doc.getElementById('gm-sales-data');if(!node)return;var next=readData(node.textContent);if(!Array.isArray(next)&&!Array.isArray(next.records))return;batch=next;render();}).catch(function(){render();});
},180*60*1000);
}
init();
})();
