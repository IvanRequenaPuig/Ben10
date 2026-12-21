const $=s=>document.querySelector(s);
const el=(t,h,c)=>{const e=document.createElement(t);e.innerHTML=h;if(c)e.className=c;return e};
const ICO={v:'⌚',g:'🛡️',m:'🧭',k:'⚡',a:'🔬',h:'🔮',r:'🚀',p:'🎬',j:'🎮'};
// Muestra img/ID.jpg si existe; si no, queda el hueco
const poner=(caja,id)=>{caja.dataset.ico=/^[vpj]\d/.test(id)?ICO[id[0]]:(ICO[id[0]]||"👤");const i=new Image();i.alt="";i.onload=()=>caja.append(i);i.src=`img/${id}.jpg`};
const info=a=>`<h3>${a[1]}</h3><p>Especie: ${a[2]}<br>Planeta: ${a[3]}<br>Poderes: ${a[4]}<br>Debilidad: ${a[5]}<br>Primera aparición: serie original</p>`;
function carta(id,html,detalle){const b=el("button",`<span class="hueco"></span>${html}`,"carta");poner(b.firstChild,id);
 b.onclick=()=>{const m=$("#modal div");m.innerHTML=`<span class="hueco"></span>${detalle}`;poner(m.firstChild,id);$("#modal").showModal()};return b}
const ov=$("#ov");let act=0;
const animar=c=>{ov.className="";void ov.offsetWidth;ov.className=c};
function elegir(n){act=(n+ALIENS.length)%ALIENS.length;const a=ALIENS[act];ov.src=`img/reloj/${a[0]}.jpg`;animar("girar");
 $("#nombre").textContent=a[1];$("#ficha").innerHTML=`<span class="hueco"></span>${info(a)}`;poner($("#ficha .hueco"),a[0]);
 [...$("#tira").children].forEach((b,i)=>b.classList.toggle("on",i===act))}
ALIENS.forEach((a,n)=>{$("#aliens").append(carta(a[0],`<h3>${a[1]}</h3>${a[3]}`,info(a)));
 const b=el("button",`<span class="hueco"></span>${a[1]}`);poner(b.firstChild,a[0]);b.onclick=()=>elegir(n);$("#tira").append(b)});
$("#ant").onclick=()=>elegir(act-1);$("#sig").onclick=()=>elegir(act+1);
$("#trans").onclick=()=>animar("destello");
addEventListener("keydown",e=>{if(e.target.tagName==="INPUT")return;if(e.key==="ArrowLeft")elegir(act-1);if(e.key==="ArrowRight")elegir(act+1)});
elegir(0);
["versiones","gente"].forEach(k=>DATOS[k].forEach(d=>$("#"+k).append(carta(d[0],`<h3>${d[1]}</h3>${d[2]}`,`<h3>${d[1]}</h3><p>${d[2]}<br>${d[3]}</p>`))));
LINEA.forEach((l,i)=>{const e=el("li",`<article><span class="hueco"></span><small>Etapa ${i+1}</small><h3>${l[0]}</h3><p>${l[1]}</p></article>`);poner(e.querySelector(".hueco"),"l"+(i+1));$("#linea").append(e)});
$("#buscar").oninput=e=>{const q=e.target.value.toLowerCase();[...$("#aliens").children].forEach((c,n)=>c.hidden=!ALIENS[n].join(" ").toLowerCase().includes(q))};
$("#menu").onclick=e=>e.target.setAttribute("aria-expanded",$("#enlaces").classList.toggle("on"));
$("#enlaces").onclick=e=>{const g=e.target.closest(".grupo>button");document.querySelectorAll(".grupo").forEach(x=>x.classList.toggle("abierto",!!g&&x===g.parentNode&&!x.classList.contains("abierto")));
 if(e.target.closest("a")){$("#enlaces").classList.remove("on");document.activeElement.blur()}};
const activo=new IntersectionObserver(l=>l.forEach(x=>{if(!x.isIntersecting)return;document.querySelectorAll("#enlaces a").forEach(k=>k.classList.toggle("actual",k.hash==="#"+x.target.id));
 document.querySelectorAll(".grupo").forEach(g=>g.classList.toggle("actual",!!g.querySelector(".actual")))}),{rootMargin:"-45% 0px -50%"});
document.querySelectorAll("header,section").forEach(s=>activo.observe(s));

const ver=new IntersectionObserver(l=>l.forEach(x=>x.isIntersecting&&x.target.classList.remove("oculto")));
document.querySelectorAll(".rejilla,ol,.panel").forEach(e=>{e.classList.add("oculto");ver.observe(e)});
const intro=$("#intro"),iv=$("#iv");document.body.style.overflow="hidden";
function cerrar(){iv.pause();intro.classList.add("fuera");document.body.style.overflow="";setTimeout(()=>intro.remove(),700)}
$("#saltar").onclick=cerrar;iv.onended=cerrar;iv.onerror=cerrar;
$("#son").onclick=e=>{iv.muted=!iv.muted;iv.play();e.target.textContent=iv.muted?"Activar sonido":"Silenciar"};

// ---- Series
let sa=0;
SERIES.forEach((s,i)=>{const b=el("button",`<small>${s[2]}</small>${s[1]}`);b.setAttribute("role","tab");b.onclick=()=>serie(i);$("#serieTabs").append(b)});
function serie(n){sa=(n+SERIES.length)%SERIES.length;const s=SERIES[sa],v=$("#serieVisor");v.classList.remove("cambio");void v.offsetWidth;v.classList.add("cambio");
 v.style.setProperty("--img",`url(${new URL(`img/${s[0]}.jpg`,location.href)})`);
 v.innerHTML=`<div class="portada"><b class="num">0${sa+1}</b></div><div class="datos"><span class="etq">${s[6]}</span><h3>${s[1]}</h3><p class="anios">${s[2]}</p><div class="stats"><div><b>${s[3]}</b>temporadas</div><div><b>${s[4]}</b>episodios</div></div><p>${s[5]}</p></div>`;
 [...$("#serieTabs").children].forEach((b,i)=>{b.classList.toggle("on",i===sa);b.setAttribute("aria-selected",i===sa)})}
serie(0);
// ---- Carteles y detalle
function cartel(id,ico,alt){const c=el("span","","cartel");c.dataset.ico=ico;c.style.setProperty("--img",`url(${new URL(`img/${id}.jpg`,location.href)})`);const i=new Image();i.alt=alt;i.onload=()=>c.append(i);i.src=`img/${id}.jpg`;return c}
function detalle(id,ico,etq,tit,sub,chips,txt){const m=$("#modal div");m.innerHTML=`<div class="det"><div></div><div><span class="etq">${etq}</span><h3>${tit}</h3><p class="anios">${sub}</p><div class="pills">${chips.map(c=>`<span>${c}</span>`).join("")}</div><p>${txt}</p></div></div>`;m.firstChild.firstChild.replaceWith(cartel(id,ico,tit));$("#modal").showModal()}
// ---- Películas
DATOS.pelis.forEach(d=>{const[anio,tipo]=d[2].split(" · ");const b=el("button","","film");b.append(cartel(d[0],"🎬",d[1]));b.insertAdjacentHTML("beforeend",`<span class="chip">${tipo}</span><h3>${d[1]}</h3><small>${anio}</small>`);
 b.onclick=()=>detalle(d[0],"🎬","Película o especial",d[1],anio,[tipo],d[3]);$("#pelis").append(b)});
$("#pa").onclick=()=>$("#pelis").scrollBy({left:-520,behavior:"smooth"});$("#ps").onclick=()=>$("#pelis").scrollBy({left:520,behavior:"smooth"});
// ---- Videojuegos
const PLAT={Todos:/./,PlayStation:/PS/,Xbox:/Xbox/,Nintendo:/Wii|DS|Switch/,PC:/PC/};
const plats=new Set(DATOS.juegos.flatMap(d=>d[3].split(", ")));
$("#jstats").textContent=`${DATOS.juegos.length} juegos · ${plats.size} plataformas · de 2007 a 2020`;
DATOS.juegos.forEach(d=>{const b=el("button","","juego");b.dataset.p=d[3];b.append(cartel(d[0],"🎮",d[1]));
 b.insertAdjacentHTML("beforeend",`<small>${d[2]} · ${BASE[d[0]]}</small><h3>${d[1]}</h3><span class="pills">${d[3].split(", ").slice(0,3).map(p=>`<span>${p}</span>`).join("")}${d[3].split(", ").length>3?`<span>+${d[3].split(", ").length-3}</span>`:""}</span>`);
 b.onclick=()=>detalle(d[0],"🎮","Videojuego",d[1],d[2]+" · "+BASE[d[0]],d[3].split(", "),"Plataformas en las que se publicó este juego de la saga.");$("#juegos").append(b)});
Object.keys(PLAT).forEach((k,i)=>{const f=el("button",k,i?"":"on");f.onclick=()=>{[...$("#filtros").children].forEach(x=>x.classList.toggle("on",x===f));[...$("#juegos").children].forEach(j=>j.hidden=!PLAT[k].test(j.dataset.p))};$("#filtros").append(f)});
// ---- Cabeceras numeradas
const NOM=["Inicio","El Omnitrix","Alienígenas","Personajes","Series","Películas","Videojuegos","Cronología"];
document.querySelectorAll("section").forEach((s,i)=>s.querySelector("h2")&&s.querySelector("h2").insertAdjacentHTML("beforebegin",`<span class="etq">${String(i+1).padStart(2,"0")} · ${NOM[i+1].toUpperCase()}</span>`));
addEventListener("keydown",e=>{if(e.target.tagName==="INPUT"||innerWidth<0)return;if(e.target.closest&&e.target.closest("#series")){if(e.key==="ArrowLeft")serie(sa-1);if(e.key==="ArrowRight")serie(sa+1)}});
