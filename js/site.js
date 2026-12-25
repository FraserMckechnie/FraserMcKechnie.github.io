{
  const $ = s => document.querySelector(s);
  const page = document.body.dataset.page;

  // Header and footer, shared by every page
  // On the home page the links scroll to sections; elsewhere they go back to the home page at that section
  const home = "";
  const links = [["#home", "Home", "home"], [home + "#trips", "Writing", "trips"], [home + "#paintings", "Gallery", "gallery"], [home + "#photos", "Photos", "photos"], [home + "#about", "About", "about"]];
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

// Photo slider, just before About
{const shots=["winter-lead","fraser/swiss-route-grand-capucin","bivvy","pitch","alpine-belay","summit-selfie","alpine-crack","alpine-ridge","sea-cliff","granite-belay","glen-boulder","forest-boulder","summit"].map(n=>`images/${n.includes("/")?n:"climbing/"+n}.jpg`);
const sec=document.createElement("section");sec.id="photos";
sec.innerHTML=`<div class="wrap"><h2>Photos</h2><div class="slider"><img alt=""><button type="button" class="s-prev" aria-label="Previous photo">&#8249;</button><button type="button" class="s-next" aria-label="Next photo">&#8250;</button></div><p class="s-count"></p></div>`;
document.getElementById("about").before(sec);
const box=sec.querySelector(".slider");let img=box.querySelector("img"),i=0,x=null,busy=false,timer;
const show=()=>{img.alt="Climbing photo "+(i+1);sec.querySelector(".s-count").textContent=(i+1)+" / "+shots.length};
const restart=()=>{clearInterval(timer);timer=setInterval(()=>go(1),10000)};
// New photo slides in from the side of the arrow while the old one slides out
const go=d=>{restart();if(busy)return;if(!d){img.src=shots[i];show();return}
busy=true;i=(i+d+shots.length)%shots.length;const old=img,next=old.cloneNode();next.src=shots[i];
next.decode().catch(()=>{}).then(()=>{box.prepend(next);img=next;show();
const o={duration:500,easing:"ease-in-out"};
next.animate([{transform:`translateX(${d*100}%)`},{transform:"translateX(0)"}],o);
old.animate([{transform:"translateX(0)"},{transform:`translateX(${-d*100}%)`}],{...o,fill:"forwards"}).finished.then(()=>{old.remove();busy=false})})};
sec.querySelector(".s-prev").onclick=()=>go(-1);sec.querySelector(".s-next").onclick=()=>go(1);
box.addEventListener("touchstart",e=>x=e.touches[0].clientX,{passive:true});
box.addEventListener("touchend",e=>{const d=e.changedTouches[0].clientX-x;if(Math.abs(d)>40)go(d<0?1:-1)});
go(0);if(location.hash==="#photos")sec.scrollIntoView()}
