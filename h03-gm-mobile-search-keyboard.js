(function(){'use strict';
if(window.__gmSearchKeyboard)return;window.__gmSearchKeyboard=true;
function boot(){const form=document.getElementById('gm-ts-form'),box=document.getElementById('gm-top-search');if(!form||!box)return false;
const button=form.querySelector('.gm-ts-submit'),query=form.querySelector('#gm-ts-query');if(!button||!query)return false;
['gm-ts-start','gm-ts-end'].forEach(id=>{const input=document.getElementById(id),label=input?.closest('label');if(label&&!label.querySelector('.gm-date-optional')){const note=document.createElement('small');note.className='gm-date-optional';note.textContent='(Zorunlu Değil)';label.append(note)}});
box.querySelectorAll('.gm-ts-hint').forEach(p=>p.hidden=true);
const vv=window.visualViewport;if(!vv)return true;
const placeholder=document.createElement('span');placeholder.hidden=true;placeholder.className='gm-keyboard-placeholder';
const dock=document.createElement('div');dock.className='gm-keyboard-dock';dock.hidden=true;document.body.append(dock);
let baseline=vv.height,frame=0,active=false,priorForm=button.getAttribute('form');
function restore(){if(!active)return;placeholder.replaceWith(button);if(priorForm===null)button.removeAttribute('form');else button.setAttribute('form',priorForm);dock.hidden=true;box.classList.remove('gm-keyboard-active');active=false;const list=document.getElementById('gm-ts-suggestions');if(list){list.style.removeProperty('--gm-keyboard-list-height');list.classList.remove('gm-keyboard-list')}}
function update(){frame=0;const focus=document.activeElement,inside=box.contains(focus)||dock.contains(focus),mobile=matchMedia('(max-width:767px)').matches,scale=Math.abs(vv.scale-1)<.05;
if(!inside&&scale)baseline=Math.max(baseline,vv.height);
const lost=Math.max(baseline,document.documentElement.clientHeight)-vv.height;
const keyboard=mobile&&scale&&inside&&lost>Math.max(120,baseline*.18)&&!box.querySelector('dialog[open]');
if(!keyboard){restore();return}
if(!active){button.before(placeholder);button.setAttribute('form',form.id);dock.append(button);dock.hidden=false;box.classList.add('gm-keyboard-active');active=true}
const height=64,bottom=vv.offsetTop+vv.height;dock.style.top=Math.max(vv.offsetTop,bottom-height)+'px';dock.style.left=vv.offsetLeft+'px';dock.style.width=vv.width+'px';
const list=document.getElementById('gm-ts-suggestions');if(list&&!list.hidden){let r=list.getBoundingClientRect();const available=bottom-height-r.top-8;if(available<80&&document.activeElement===query){const delta=Math.min(80-available,Math.max(0,query.getBoundingClientRect().top-vv.offsetTop-8));if(delta>0){window.scrollBy(0,delta);r=list.getBoundingClientRect()}}list.classList.add('gm-keyboard-list');list.style.setProperty('--gm-keyboard-list-height',Math.max(0,bottom-height-r.top-8)+'px')}
}
function queue(){if(!frame)frame=requestAnimationFrame(update)}
vv.addEventListener('resize',queue,{passive:true});vv.addEventListener('scroll',queue,{passive:true});window.addEventListener('resize',queue,{passive:true});window.addEventListener('scroll',queue,{passive:true});document.addEventListener('focusin',queue);document.addEventListener('focusout',queue);box.addEventListener('input',queue);box.addEventListener('click',queue);window.addEventListener('pageshow',queue);
new MutationObserver(queue).observe(box,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','open']});queue();return true}
function start(){if(boot())return;const o=new MutationObserver(()=>{if(boot())o.disconnect()});o.observe(document.body,{childList:true,subtree:true})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
