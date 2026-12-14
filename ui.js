/* AI Pin: barra in alto, tab bar in basso e comparsa morbida, uguali in tutte le pagine. */
(function(){
const TABS=[
 ["index.html","Pin",'<path d="M15.6 3.2c3 0 4.9 2.5 4.9 6 0 2 .4 3.9.4 6.1a8.9 8.9 0 1 1-17-3.7C6.3 7.2 10.7 3.2 15.6 3.2z"/><circle cx="11.6" cy="14.6" r="4.2"/>'],
 ["3d.html","3D",'<path d="M12 2.8l8.5 4.7v9L12 21.2l-8.5-4.7v-9z"/><path d="M12 12l8.5-4.5M12 12v9.2M12 12L3.5 7.5"/>'],
 ["lista.html","Lista",'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M3.5 6l1.2 1.2L6.8 5M3.5 12l1.2 1.2L6.8 11M3.5 18l1.2 1.2L6.8 17"/>'],
 ["mappa.html","Mappa",'<path d="M12 21.5s7-6.4 7-12a7 7 0 0 0-14 0c0 5.6 7 12 7 12z"/><circle cx="12" cy="9.5" r="2.5"/>'],
 ["assemblaggio.html","Guida",'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/><path d="M9 8h7M9 12h5"/>']];
const GUIDA=["assemblaggio.html","schema.html","firmware.html","mercato.html"];
const NAMES={"index.html":"Il progetto","3d.html":"Modello 3D","lista.html":"Lista della spesa","mappa.html":"Dove comprare","assemblaggio.html":"Montaggio","schema.html":"Schema elettrico","firmware.html":"Firmware","mercato.html":"Il mercato"};
let cur=(location.pathname.split("/").pop()||"index.html");if(!/\.html$/.test(cur))cur="index.html";
const tb=document.createElement("header");tb.className="topbar";
tb.innerHTML=`<a class="brand" href="index.html"><i></i>AI Pin</a><span class="pg">${NAMES[cur]||""}</span>`;
document.body.prepend(tb);
const nav=document.createElement("nav");nav.className="tabbar";nav.setAttribute("aria-label","Sezioni");
nav.innerHTML=`<svg width="0" height="0" style="position:absolute"><defs><linearGradient id="tabg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c4b5fd"/><stop offset="1" stop-color="#67e8f9"/></linearGradient></defs></svg>`+
 TABS.map(([h,t,p])=>{const on=h===cur||(h==="assemblaggio.html"&&GUIDA.includes(cur));return `<a href="${h}"${on?' class="on" aria-current="page"':""}><svg viewBox="0 0 24 24">${p}</svg>${t}</a>`}).join("");
document.body.appendChild(nav);
// sotto-sezioni della guida
if(GUIDA.includes(cur)){const m=document.querySelector("main");if(m){const s=document.createElement("div");s.className="seg2 guidesub";
 s.innerHTML=[["assemblaggio.html","Montaggio"],["schema.html","Schema"],["firmware.html","Firmware"],["mercato.html","Mercato"]].map(([h,t])=>`<a href="${h}"${h===cur?' class="on"':""}>${t}</a>`).join("");m.prepend(s)}}
addEventListener("scroll",()=>tb.classList.toggle("sc",scrollY>8),{passive:true});
const els=document.querySelectorAll("main .card, main h2, main .box, main .rvx, main figure");
if("IntersectionObserver" in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{rootMargin:"0px 0px -6% 0px"});
 els.forEach(e=>{const r=e.getBoundingClientRect();if(r.top<innerHeight){return}e.classList.add("rv");io.observe(e)})}
})();
