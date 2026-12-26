{
  const $ = s => document.querySelector(s);
  const page = document.body.dataset.page;

  // Header and footer, shared by every page
  // On the home page the links scroll to sections; elsewhere they go back to the home page at that section
  const home = "";
  const links = [["#home", "Home", "home"], [home + "#trips", "Writing", "trips"], [home + "#photos", "Photos", "photos"], [home + "#paintings", "Gallery", "gallery"], [home + "#about", "About", "about"]];
  $("header").innerHTML = `<div class="wrap">
    <nav aria-label="Main">${links.map(([h, t, k]) => `<a href="${h}"${k === page ? ' aria-current="page"' : ""}>${t}</a>`).join("")}</nav>
  </div>`;
  $("footer").innerHTML = `<div class="wrap">
    <span>All content © ${SITE.year} ${SITE.name}</span>
    <span><a href="${SITE.instagram}">Instagram</a><a href="${SITE.ukc}">UKClimbing</a></span>
  </div>`;
  document.title = document.title.replace("{name}", SITE.name);
  for (const el of document.querySelectorAll("[data-site]")) el.textContent = SITE[el.dataset.site];

  const tripCard = t => `<div class="card">
    <a class="pic" href="#trip-${t.id}"><img src="${t.image}" alt="" loading="lazy"></a>
    <div class="meta"><b>${t.when}</b> · ${t.where}</div>
    <h3><a href="#trip-${t.id}">${t.title}</a></h3>
    <p>${t.excerpt}</p>
    <a class="more" href="#trip-${t.id}">Read more →</a>
  </div>`;

  // Home
  if (true) {
    $("#latest").innerHTML = TRIPS.slice(0, 3).map(tripCard).join("");
    $("#strip").innerHTML = PAINTINGS.slice(0, 6).map(p => `<a href="#gallery"><img src="${p.image}" alt="${p.title}" loading="lazy"></a>`).join("");
    $("#about-text").innerHTML = SITE.about.map(p => `<p>${p}</p>`).join("");
    $("#hero-img").src = SITE.heroImage;
    $("#hero-cap").textContent = SITE.heroCaption;
    $("#about-img").src = SITE.aboutImage;
  }

  // Trip reports list
  if (true) $("#all").innerHTML = TRIPS.map(tripCard).join("");

  // Single trip, chosen by the #id in the address
  if (true) {
    const show = () => {
      const t = TRIPS.find(x => x.id === location.hash.slice(6)) || TRIPS[0];
      
      $("#cover").src = t.image;
      $("#post").innerHTML = `<div class="meta"><b>${t.when}</b> · ${t.where}</div>
        <h1>${t.title}</h1>
        ${t.body.map(b => typeof b === "string" ? b : `<figure><img src="${b.image}" alt="${b.caption || ""}"><figcaption>${b.caption || ""}</figcaption></figure>`).join("")}
        ${t.source ? `<p class="note">Adapted from <a href="${t.source}">my article on UKClimbing</a>.</p>` : ""}
        <a class="more back" href="#all-trips">← All writing</a>`;
      
    };
    show();
    addEventListener("hashchange", show);
  }

  // Gallery with lightbox
  if (true) {
    $("#paint").innerHTML = PAINTINGS.map((p, i) => `<figure>
      <button data-i="${i}" aria-label="View ${p.title} larger"><img src="${p.image}" alt="${p.title}" loading="lazy"></button>
      <figcaption>${p.title}</figcaption>
    </figure>`).join("");

    const lb = $("#lb"), img = $("#lb img"), cap = $("#lb p");
    let cur = 0;
    const open = i => {
      cur = (i + PAINTINGS.length) % PAINTINGS.length;
      const p = PAINTINGS[cur];
      img.src = p.image; img.alt = p.title;
      cap.textContent = p.title;
      lb.classList.add("open"); $("#lb .x").focus();
    };
    const close = () => { lb.classList.remove("open"); document.querySelector(`[data-i="${cur}"]`)?.focus(); };
    $("#paint").addEventListener("click", e => { const b = e.target.closest("button"); if (b) open(+b.dataset.i); });
    $("#lb .x").onclick = close;
    $("#lb .prev").onclick = () => open(cur - 1);
    $("#lb .next").onclick = () => open(cur + 1);
    lb.addEventListener("click", e => { if (e.target === lb) close(); });
    addEventListener("keydown", e => {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") open(cur - 1);
      if (e.key === "ArrowRight") open(cur + 1);
    });
  }
}

{const route=()=>{const h=location.hash.slice(1);const v=h.startsWith("trip-")?"trip":["all-trips","gallery"].includes(h)?h:"home";
document.querySelectorAll(".view").forEach(e=>e.hidden=e.id!=="v-"+v);
const t=v==="home"&&h&&document.getElementById(h);t?t.scrollIntoView():scrollTo(0,0)};
addEventListener("hashchange",route);route();}
if(PAINTINGS.length<2){document.querySelectorAll(".lb .prev,.lb .next").forEach(e=>e.hidden=true);document.querySelectorAll("#strip,#paint").forEach(e=>e.style.cssText="display:block;columns:auto;max-width:720px");document.querySelectorAll("#strip img,#paint img").forEach(e=>e.style.cssText="width:100%;height:auto;aspect-ratio:auto")}

{const head=()=>{const h=location.hash.slice(1);document.body.classList.toggle("on-home",!(h.startsWith("trip-")||h==="all-trips"||h==="gallery"));document.body.classList.toggle("at-top",scrollY<40)};
addEventListener("hashchange",head);addEventListener("scroll",head,{passive:true});head();}

{const mark=()=>{const h=location.hash.slice(1);const cur=h==="all-trips"||h.startsWith("trip-")?"#all-trips":h==="gallery"?"#gallery":h==="about"?"#about":h==="photos"?"#photos":h==="trips"?"#trips":h==="paintings"?"#paintings":"#home";
document.querySelectorAll("header nav a").forEach(a=>a.getAttribute("href")===cur?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"))};
addEventListener("hashchange",mark);mark();}

// Menu buttons scroll to their section of the home page
{const nav=document.querySelector("header nav");
nav.addEventListener("click",e=>{const a=e.target.closest("a");if(!a)return;e.preventDefault();
const id=a.getAttribute("href").slice(1);
const away=document.getElementById("v-home").hidden;
document.querySelectorAll(".view").forEach(v=>v.hidden=v.id!=="v-home");
if(away)scrollTo({top:0,behavior:"instant"});
try{history.replaceState(null,"","#"+id)}catch(err){}
document.body.classList.add("on-home");document.body.classList.toggle("at-top",scrollY<40);
const t=document.getElementById(id);
glide(t);
nav.querySelectorAll("a").forEach(x=>x===a?x.setAttribute("aria-current","page"):x.removeAttribute("aria-current"))})}

// Same scroll animation from any page; the target is re-measured while images load
function glide(t){const from=scrollY,start=performance.now();
const step=now=>{const k=Math.min(Math.max((now-start)/650,0),1),ease=k<.5?4*k*k*k:1-Math.pow(2-2*k,3)/2;
const to=t&&t.id!=="home"?Math.min(t.getBoundingClientRect().top+scrollY-60,document.documentElement.scrollHeight-innerHeight):0;
scrollTo({top:from+(to-from)*ease,behavior:"instant"});if(k<1)requestAnimationFrame(step)};
requestAnimationFrame(step)}

// Photo strip: every photo in one line, drifting left to right
{const shots=["trip-photo-1","trip-photo-2","trip-photo-3","trip-photo-4","trip-photo-5","trip-photo-6","trip-photo-7","trip-photo-8","fraser/swiss-route-grand-capucin","bivvy","pitch","alpine-belay","alpine-crack","alpine-ridge","sea-cliff","granite-belay","glen-boulder","summit"].map(n=>`images/${n.includes("/")?n:"climbing/"+n}.jpg`);
// New random order on each visit
for(let n=shots.length-1;n>0;n--){const r=Math.floor(Math.random()*(n+1));[shots[n],shots[r]]=[shots[r],shots[n]]}
const sec=document.createElement("section");sec.id="photos";
const set=hidden=>shots.map((src,n)=>`<img src="${src}" alt="${hidden?"":"Climbing photo "+(n+1)}">`).join("");
sec.innerHTML=`<div class="wrap"><h2>Photos</h2></div><div class="strip-move"><div class="track"><div>${set()}</div><div aria-hidden="true">${set(true)}</div></div></div>`;
document.getElementById("paintings").before(sec);
// The same strip on the Writing page
const copy=sec.cloneNode(true);copy.removeAttribute("id");document.getElementById("v-all-trips").append(copy);
if(location.hash==="#photos")sec.scrollIntoView()}

// Wide screens get the landscape banner, phones keep the original
{const img=document.querySelector(".hero img"),tall=img&&img.getAttribute("src"),mq=matchMedia("(min-aspect-ratio: 5/4)");
if(img){const set=()=>{img.src=mq.matches?"images/climbing/winter-wide.jpg":tall};mq.addEventListener("change",set);set()}}

// The orange menu underline follows the section on screen
{const nav=document.querySelector("header nav"),links=[...nav.querySelectorAll("a")],bar=document.createElement("span");
bar.className="nav-bar";bar.setAttribute("aria-hidden","true");nav.append(bar);
const move=()=>{const a=nav.querySelector('a[aria-current="page"]');bar.style.opacity=a?1:0;
if(a){bar.style.width=a.offsetWidth+"px";bar.style.transform=`translate(${a.offsetLeft}px,${a.offsetTop+a.offsetHeight-2}px)`}};
const spy=()=>{if(document.getElementById("v-home").hidden){move();return}
let cur="#home";for(const id of ["trips","photos","paintings","about"]){const s=document.getElementById(id);if(s&&s.getBoundingClientRect().top<=innerHeight*.4)cur="#"+id}
if(scrollY+innerHeight>=document.documentElement.scrollHeight-4)cur="#about";
links.forEach(a=>{const on=a.getAttribute("href")===cur;if(on!==a.hasAttribute("aria-current"))on?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current")});move()};
new MutationObserver(move).observe(nav,{subtree:true,attributeFilter:["aria-current"]});
addEventListener("scroll",spy,{passive:true});addEventListener("resize",spy);addEventListener("hashchange",spy);addEventListener("load",spy);
document.fonts&&document.fonts.ready.then(spy);spy()}

// Grab and pull the photo strips; they drift on again after you let go
document.querySelectorAll(".strip-move").forEach(box=>{const track=box.querySelector(".track"),set=track.firstElementChild;
const calm=matchMedia("(prefers-reduced-motion: reduce)");let pos=0,v=0,held=false,lastX=0,lastT=0,prev=performance.now();
track.querySelectorAll("img").forEach(i=>i.draggable=false);
box.addEventListener("pointerdown",e=>{if(e.button)return;held=true;v=0;lastX=e.clientX;lastT=e.timeStamp;try{box.setPointerCapture(e.pointerId)}catch(err){}box.classList.add("held")});
box.addEventListener("pointermove",e=>{if(!held)return;const dx=e.clientX-lastX;pos-=dx;v=-dx/Math.max(e.timeStamp-lastT,8)*1000;lastX=e.clientX;lastT=e.timeStamp});
const release=e=>{if(!held)return;held=false;box.classList.remove("held");if(e.timeStamp-lastT>80)v=0;v=Math.max(-2500,Math.min(2500,v))};
box.addEventListener("pointerup",release);box.addEventListener("pointercancel",release);
const frame=now=>{const dt=Math.min((now-prev)/1000,.05);prev=now;const w=set.offsetWidth;
if(w){if(!held){const drift=calm.matches?0:w/115;pos+=(drift+v)*dt;v*=Math.exp(-3*dt)}pos=((pos%w)+w)%w;track.style.transform=`translateX(${-pos}px)`}
requestAnimationFrame(frame)};requestAnimationFrame(frame)});
