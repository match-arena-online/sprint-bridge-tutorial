(function(){var d=document,$=function(i){return d.getElementById(i)},b=$('los'),h=$('hinweis'),laedt=false;
var W=window.WERK={};
function lies(e){var v=e.type==='checkbox'?e.checked:+e.value;W[e.name]=e.dataset.prozent?v/100:v;var o=e.parentNode.querySelector('output');if(o)o.textContent=String(v).replace('.',',')+(e.dataset.einheit||'')}
d.querySelectorAll('.regler input').forEach(function(e){lies(e);e.addEventListener('input',function(){lies(e);if(e.dataset.neu&&window.werkstattStart){clearTimeout(window.__n);window.__n=setTimeout(werkstattStart,250)}})});
window.addEventListener('werkstatt',function(e){var v=e.detail,f=function(n){return n.toLocaleString('de-DE')};$('m-calls').textContent=f(v.calls);$('m-tri').textContent=f(v.tri);$('m-pl').textContent=f(v.planken);$('m-fps').textContent=f(v.fps)});
function lade(u){return new Promise(function(a,z){var e=d.createElement('script');e.src=u;e.onload=a;e.onerror=function(){e.remove();z()};d.body.appendChild(e)})}
b.onclick=function(){if(laedt)return;h.textContent='';if(window.werkstattStart)return werkstattStart();laedt=true;b.textContent='Lädt …';
(window.THREE?Promise.resolve():lade('three.min.js')).then(function(){return lade('werkstatt.js')}).then(function(){laedt=false;b.textContent='Demo starten'},function(){laedt=false;b.textContent='Nochmal laden';h.textContent='Die Demo konnte nicht geladen werden. Prüfe deine Verbindung.'})};
d.querySelectorAll('.code button').forEach(function(k){k.onclick=function(){var t=k.parentNode.querySelector('code').textContent,ok=function(){k.textContent='Kopiert';setTimeout(function(){k.textContent='Kopieren'},1800)};if(navigator.clipboard)navigator.clipboard.writeText(t).then(ok)}});
var l=[].slice.call(d.querySelectorAll('.inhalt a'));if('IntersectionObserver'in window){var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)l.forEach(function(a){a.classList.toggle('da',a.hash==='#'+e.target.id)})})},{rootMargin:'-15% 0px -75% 0px'});d.querySelectorAll('main section[id]').forEach(function(s){o.observe(s)})}
})();
