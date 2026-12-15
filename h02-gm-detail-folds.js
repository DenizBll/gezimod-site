(function(){
'use strict';
/* GM-DETAIL-FOLDS-v2: late normalized section IDs */
if((location.pathname==='/'||location.pathname==='/index.php')&&!location.search)return;
function prepare(){
['tourNotes','tourPhotos'].forEach(function(id){
var section=document.getElementById(id);if(!section)return;
var heading=Array.from(section.children).find(function(e){return /^H[1-6]$/.test(e.tagName)});if(!heading)return;
var panel=section.querySelector(':scope > .gm-fold-content');
if(!panel){
panel=document.createElement('div');panel.className='gm-fold-content';panel.id=id+'-content';panel.hidden=true;
Array.from(section.childNodes).forEach(function(n){if(n!==heading)panel.appendChild(n)});
section.appendChild(panel);
var button=document.createElement('button');button.type='button';button.className='gm-fold-toggle';button.setAttribute('aria-expanded','false');button.setAttribute('aria-controls',panel.id);
var label=document.createElement('span');label.textContent=heading.textContent.trim();var icon=document.createElement('span');icon.className='gm-fold-icon';icon.setAttribute('aria-hidden','true');icon.textContent='+';button.append(label,icon);heading.replaceChildren(button);
button.addEventListener('click',function(){var open=button.getAttribute('aria-expanded')!=='true';button.setAttribute('aria-expanded',String(open));panel.hidden=!open;icon.textContent=open?'−':'+'});
section.setAttribute('data-gm-fold','1');
}
Array.from(section.childNodes).forEach(function(n){if(n!==heading&&n!==panel)panel.appendChild(n)});
panel.querySelectorAll('details.gm-summary-source-notes').forEach(function(d){Array.from(d.childNodes).forEach(function(n){if(n.nodeName!=='SUMMARY')d.before(n)});d.remove()});
});
}
var scheduled=false;function schedule(){if(scheduled)return;scheduled=true;requestAnimationFrame(function(){scheduled=false;prepare()})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',prepare,{once:true});else prepare();
new MutationObserver(function(records){if(records.some(function(r){if(r.type==='attributes')return r.target.id==='tourNotes'||r.target.id==='tourPhotos';return Array.from(r.addedNodes).some(function(n){return n.nodeType===1&&(n.id==='tourNotes'||n.id==='tourPhotos'||n.querySelector&&n.querySelector('#tourNotes,#tourPhotos')||n.closest&&n.closest('#tourNotes,#tourPhotos'))})}))schedule()}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['id']});
document.addEventListener('click',function(e){var a=e.target.closest('a[href="#tourNotes"],a[href="#tourPhotos"]');if(!a)return;var s=document.querySelector(a.getAttribute('href')),b=s&&s.querySelector('.gm-fold-toggle');if(b&&b.getAttribute('aria-expanded')==='false')b.click()});
})();
