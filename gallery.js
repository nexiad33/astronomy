/* ===== GALLERY: "Exhibit" view, "Where in the sky" view and zoomable full screen =====
   A photo is recognised from its file name (for example "M42-final.jpg" or "Orion nebula.png").
   BEFORE AND AFTER: put the unprocessed frame in a "raw" folder inside the album, with the same name as the photo
   (for example gallery/Deep Sky/raw/M8-final.jpg next to gallery/Deep Sky/M8-final.png). The extension may differ.
   Export it with the same crop and size as the final photo, so the two line up. A "Before and after" button then appears.
   To add an object, add a line to CATALOG:
   [code, file name pattern, hours of right ascension, declination, distance in light years, English name, Greek name, English constellation, Greek constellation] */
const CATALOG=[
 ["M31","m[ _-]?31|andromeda",.712,41.27,25e5,"Andromeda Galaxy","Γαλαξίας της Ανδρομέδας","Andromeda","Ανδρομέδα"],
 ["M33","m[ _-]?33|triangulum",1.564,30.66,27e5,"Triangulum Galaxy","Γαλαξίας του Τριγώνου","Triangulum","Τρίγωνο"],
 ["M42","m[ _-]?42|orion",5.588,-5.39,1344,"Orion Nebula","Νεφέλωμα του Ωρίωνα","Orion","Ωρίων"],
 ["M45","m[ _-]?45|pleiades",3.79,24.12,444,"Pleiades","Πλειάδες","Taurus","Ταύρος"],
 ["M1","m[ _-]?1|crab",5.575,22.01,6500,"Crab Nebula","Νεφέλωμα του Καρκίνου","Taurus","Ταύρος"],
 ["M8","m[ _-]?8|lagoon",18.06,-24.38,4100,"Lagoon Nebula","Νεφέλωμα της Λιμνοθάλασσας","Sagittarius","Τοξότης"],
 ["M20","m[ _-]?20|trifid",18.045,-23.03,5200,"Trifid Nebula","Τριχοτομημένο Νεφέλωμα","Sagittarius","Τοξότης"],
 ["M16","m[ _-]?16|eagle",18.313,-13.79,5700,"Eagle Nebula","Νεφέλωμα του Αετού","Serpens","Όφις"],
 ["M17","m[ _-]?17|omega neb",18.346,-16.18,5500,"Omega Nebula","Νεφέλωμα Ωμέγα","Sagittarius","Τοξότης"],
 ["M13","m[ _-]?13|hercules",16.695,36.46,22200,"Hercules Cluster","Σμήνος του Ηρακλή","Hercules","Ηρακλής"],
 ["M27","m[ _-]?27|dumbbell",19.994,22.72,1360,"Dumbbell Nebula","Νεφέλωμα του Αλτήρα","Vulpecula","Αλώπηξ"],
 ["M57","m[ _-]?57|ring neb",18.893,33.03,2300,"Ring Nebula","Δακτυλιοειδές Νεφέλωμα","Lyra","Λύρα"],
 ["M51","m[ _-]?51|whirlpool",13.498,47.2,23e6,"Whirlpool Galaxy","Γαλαξίας της Δίνης","Canes Venatici","Θηρευτικοί Κύνες"],
 ["M81","m[ _-]?81|bode",9.926,69.07,118e5,"Bode's Galaxy","Γαλαξίας του Bode","Ursa Major","Μεγάλη Άρκτος"],
 ["NGC 7000","ngc[ _-]?7000|north america",20.988,44.33,2600,"North America Nebula","Νεφέλωμα της Βόρειας Αμερικής","Cygnus","Κύκνος"]
].map(c=>({code:c[0],re:new RegExp("(^|[^a-z0-9])("+c[1]+")(?![0-9])","i"),ra:c[2],dec:c[3],ly:c[4],name:{en:c[5],el:c[6]},con:{en:c[7],el:c[8]}}));

/* bright stars that help you find your way on the map: [hours, degrees, English, Greek] */
const GUIDES=[[6.752,-16.72,"Sirius","Σείριος"],[5.919,7.41,"Betelgeuse","Μπετελγκέζ"],[5.278,46,"Capella","Αίγα"],[14.261,19.18,"Arcturus","Αρκτούρος"],[18.616,38.78,"Vega","Βέγας"],[19.846,8.87,"Altair","Αλτάιρ"],[20.69,45.28,"Deneb","Ντενέμπ"],[16.49,-26.43,"Antares","Αντάρης"],[10.139,11.97,"Regulus","Βασιλίσκος"],[13.42,-11.16,"Spica","Στάχυς"],[2.53,89.26,"Polaris","Πολικός"]];

const GT={
 en:{v_show:"Exhibit",v_map:"Where in the sky",g_con:"Constellation",g_dist:"Distance",g_ly:"light years",g_million:"million",g_light:"The light in this photo travelled for about {d} years before reaching the camera.",g_tonight:"Its height tonight from {p}",g_peak:"Highest in the dark: {a}° at {t}",g_low:"Too low to photograph during tonight's darkness",g_best:"Best time of year: {m}",g_open:"Open full screen",g_hint:"Scroll or pinch to zoom, drag to move",g_map:"Each photo sits where its object is in the real sky. Press one to see it.",g_now:"Above your horizon now",g_mw:"Milky Way",g_dark:"Dark hours",g_cmp:"Before and after",g_raw:"Raw",g_fin:"Processed",g_drag:"Move the line to compare the raw frame with the processed photo"},
 el:{v_show:"Έκθεση",v_map:"Πού στον ουρανό",g_con:"Αστερισμός",g_dist:"Απόσταση",g_ly:"έτη φωτός",g_million:"εκατ.",g_light:"Το φως αυτής της φωτογραφίας ταξίδεψε περίπου {d} χρόνια μέχρι να φτάσει στην κάμερα.",g_tonight:"Το ύψος του απόψε από: {p}",g_peak:"Μέγιστο ύψος στο σκοτάδι: {a}° στις {t}",g_low:"Πολύ χαμηλά για φωτογράφιση στο αποψινό σκοτάδι",g_best:"Καλύτερη εποχή: {m}",g_open:"Άνοιγμα σε πλήρη οθόνη",g_hint:"Κύλισε ή τσίμπησε για μεγέθυνση, σύρε για μετακίνηση",g_map:"Κάθε φωτογραφία βρίσκεται εκεί που είναι το αντικείμενο στον πραγματικό ουρανό. Πάτησε μία για να τη δεις.",g_now:"Πάνω από τον ορίζοντά σου τώρα",g_mw:"Γαλαξίας",g_dark:"Ώρες σκότους",g_cmp:"Πριν και μετά",g_raw:"Ακατέργαστη",g_fin:"Επεξεργασμένη",g_drag:"Μετακίνησε τη γραμμή για να συγκρίνεις την ακατέργαστη λήψη με την τελική φωτογραφία"}
};
const gt=(k,v={})=>GT[lang][k].replace(/\{(\w)\}/g,(_,x)=>v[x]);

let gview="show",gsel="",gl=[],gcmp=false,gsweep=false;   // gcmp: the before and after view is on
/* gallery.json lists each photo as its path, or as {"src": path, "raw": path of the raw frame} */
const photoInfo=e=>{const f=typeof e==="string"?e:e.src,file=f.split("/").pop().replace(/\.\w+$/,""),o=CATALOG.find(c=>c.re.test(file));
 return{src:encodeURI(f),raw:e.raw?encodeURI(e.raw):"",album:f.split("/")[1]||"",obj:o,title:o?o.name[lang]:file.replace(/[_-]+/g," ").replace(/\b(final|compressed|siril)\b/gi,"").trim()||file}};
const far=ly=>ly>=1e6?(ly/1e6).toLocaleString(locale(),{maximumFractionDigits:1})+" "+GT[lang].g_million:ly.toLocaleString(locale());
const altAt=(o,ts)=>altOf({ra:o.ra*15*RAD,dec:o.dec*RAD},jd(ts));

/* how high the object climbs between sunset and sunrise tonight */
function nightChart(o){
 const [y,m,d]=new Date(Date.now()-8*36e5).toLocaleDateString("sv-SE",{timeZone:TZ}).split("-").map(Number),t0=dayStart(y,m-1,d);
 const sun=cross(sunAlt,-.833,t0+12*36e5,t0+36*36e5),dk=cross(sunAlt,-18,t0+12*36e5,t0+36*36e5);
 const best=new Date(Date.UTC(2025,8,21)+((o.ra*15.22)%365)*DAY).toLocaleDateString(locale(),{month:"long",timeZone:"UTC"});
 const season=`<p class="g-note">${gt("g_best",{m:best})}</p>`;
 if(!sun.down||!sun.up)return season;
 const a=sun.down,b=sun.up,W=320,H=110,X=ts=>(ts-a)/(b-a)*W,Y=h=>H-Math.max(0,h)/90*H;
 let pts=[],peak=null;
 for(let i=0;i<=96;i++){const ts=a+(b-a)*i/96,h=altAt(o,ts);pts.push(X(ts).toFixed(1)+","+Y(h).toFixed(1));if(dk.down&&dk.up&&ts>=dk.down&&ts<=dk.up&&(!peak||h>peak.h))peak={h,ts}}
 return `<h4>${gt("g_tonight",{p:esc(LOCNAME)})}</h4>
 <svg class="g-chart" viewBox="0 -4 ${W} ${H+8}" role="img" aria-label="${gt("g_tonight",{p:esc(LOCNAME)})}">
  ${dk.down&&dk.up?`<rect x="${X(dk.down)}" y="0" width="${X(dk.up)-X(dk.down)}" height="${H}" class="dk"/>`:""}
  ${[30,60,90].map(h=>`<line x1="0" x2="${W}" y1="${Y(h)}" y2="${Y(h)}" class="gr"/><text x="3" y="${Y(h)+11}">${h}°</text>`).join("")}
  <line x1="0" x2="${W}" y1="${H}" y2="${H}" class="hz"/><polyline points="${pts.join(" ")}" class="cv"/>
  ${peak&&peak.h>10?`<circle cx="${X(peak.ts)}" cy="${Y(peak.h)}" r="4" class="pk"/>`:""}</svg>
 <div class="g-axis"><span>${hm(a)}</span><span><i></i>${gt("g_dark")}</span><span>${hm(b)}</span></div>
 <p class="g-note"><b>${peak&&peak.h>10?gt("g_peak",{a:Math.round(peak.h),t:hm(peak.ts)}):gt("g_low")}</b></p>${season}`}

function exhibit(list){
 let i=Math.max(0,list.findIndex(p=>p.src===gsel));const p=list[i],o=p.obj,cmp=gcmp&&p.raw;gsel=p.src;
 return `<div class="g-show">
  <div class="g-stage" style="--img:url('${p.src.replace(/'/g,"%27")}')">
   ${cmp?`<div class="g-cmp" style="--x:50%"><img src="${p.src}" alt="${esc(p.title)}"><img class="raw" src="${p.raw}" alt="">
    <span class="g-lab l">${GT[lang].g_raw}</span><span class="g-lab r">${GT[lang].g_fin}</span><i class="line"></i>
    <span class="knob" role="slider" tabindex="0" aria-label="${GT[lang].g_drag}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50"><svg width="24" height="14" viewBox="0 0 24 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 2 2 7l5 5M17 2l5 5-5 5"/></svg></span></div>`
   :`<button class="g-main" data-open="${i}" aria-label="${GT[lang].g_open}"><img src="${p.src}" alt="${esc(p.title)}"></button>`}
   ${p.raw?`<button class="g-tog" data-cmp aria-pressed="${!!cmp}">◐ ${GT[lang].g_cmp}</button>`:""}
   ${list.length>1?`<button class="g-arrow p" data-step="-1" aria-label="previous">&#8249;</button><button class="g-arrow n" data-step="1" aria-label="next">&#8250;</button>`:""}
  </div>
  <div class="g-info">
   <h3>${esc(p.title)}</h3>
   <p class="g-code">${o?o.code+", ":""}${esc(p.album)}</p>
   ${o?`<dl><div><dt>${GT[lang].g_con}</dt><dd>${o.con[lang]}</dd></div><div><dt>${GT[lang].g_dist}</dt><dd>${far(o.ly)} ${GT[lang].g_ly}</dd></div></dl>
   <p class="g-light">${gt("g_light",{d:far(o.ly)})}</p>${nightChart(o)}`:""}
   <button class="btn" data-open="${i}">${GT[lang].g_open}</button>
  </div>
 </div>
 ${list.length>1?`<div class="g-strip">${list.map(x=>`<button class="g-thumb${x.src===gsel?" on":""}" data-pick="${x.src}" aria-label="${esc(x.title)}"><img loading="lazy" src="${x.src}" alt=""><span>${esc(x.title)}</span></button>`).join("")}</div>`:""}`}

/* All-sky chart. Right ascension runs right to left, as you see it looking up. */
function skyChart(list){
 const W=1200,H=550,TOP=90,BOT=-60,LEFT=21;           // the left edge of the map is at 21h
 const X=ra=>((LEFT-ra+24)%24)/24*W,Y=dec=>(TOP-dec)/(TOP-BOT)*H;
 const NGPRA=192.85948*RAD,NGPD=27.12825*RAD,LN=122.93192*RAD;
 const gal2eq=(l,b)=>{const dl=LN-l*RAD,br=b*RAD,dec=Math.asin(Math.sin(NGPD)*Math.sin(br)+Math.cos(NGPD)*Math.cos(br)*Math.cos(dl)),ra=NGPRA+Math.atan2(Math.cos(br)*Math.sin(dl),Math.cos(NGPD)*Math.sin(br)-Math.sin(NGPD)*Math.cos(br)*Math.cos(dl));return[((ra/RAD/15)%24+24)%24,dec/RAD]};
 let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647,gauss=()=>(rnd()+rnd()+rnd()-1.5)*2;
 let mw="",bg="";
 for(let i=0;i<2600;i++){const l=rnd()<.4?gauss()*35:rnd()*360,[ra,dec]=gal2eq(l,gauss()*(Math.cos(l*RAD)>.7?9:6));if(dec>BOT&&dec<TOP)mw+=`<circle cx="${X(ra).toFixed(1)}" cy="${Y(dec).toFixed(1)}" r="${(rnd()*1.5+.4).toFixed(1)}"/>`}
 for(let i=0;i<420;i++)bg+=`<circle cx="${(rnd()*W).toFixed(1)}" cy="${(rnd()*H).toFixed(1)}" r="${(rnd()*rnd()*1.6+.3).toFixed(1)}"/>`;
 /* the horizon right now: for each hour of right ascension, the declination that sits exactly on it */
 const lst=RAD*(280.16+360.9856235*jd(Date.now())+LNG),lat=RAD*(Math.abs(LAT)<.5?.5:LAT);
 let up=`M0 ${lat>0?0:H}`;
 for(let x=0;x<=W;x+=6){const ra=(LEFT-x/W*24)*15*RAD,dec=Math.atan(-Math.cos(lst-ra)/Math.tan(lat))/RAD;up+=`L${x} ${Math.min(H,Math.max(0,Y(dec))).toFixed(1)}`}
 up+=`L${W} ${lat>0?0:H}Z`;
 const placed=[];
 const pins=list.map((p,i)=>{if(!p.obj)return"";let x=Math.min(W-52,Math.max(52,X(p.obj.ra))),y=Math.min(H-66,Math.max(46,Y(p.obj.dec)));
  const tx=x,ty=y;while(placed.some(q=>Math.hypot(q[0]-x,q[1]-y)<92))x=x+96<W-52?x+96:x-300;placed.push([x,y]);
  return `<g class="pin" role="button" tabindex="0" data-pick="${p.src}" aria-label="${esc(p.title)}"><line x1="${tx}" y1="${ty}" x2="${x}" y2="${y}"/>
   <clipPath id="clip${i}"><circle cx="${x}" cy="${y}" r="40"/></clipPath><image href="${p.src}" x="${x-40}" y="${y-40}" width="80" height="80" preserveAspectRatio="xMidYMid slice" clip-path="url(#clip${i})"/>
   <circle class="ring" cx="${x}" cy="${y}" r="41"/><text x="${x}" y="${y+60}">${p.obj.code}</text></g>`}).join("");
 return `<p class="sub g-mapsub">${GT[lang].g_map}</p>
 <div class="g-mapwrap"><svg class="g-map" viewBox="0 0 ${W} ${H}">
  <rect class="sky" width="${W}" height="${H}"/><path class="up" d="${up}"/>
  <g class="grid">${[...Array(12)].map((_,i)=>`<line x1="${X(i*2)}" x2="${X(i*2)}" y1="0" y2="${H}"/><text x="${X(i*2)+4}" y="${H-6}">${i*2}h</text>`).join("")}${[-30,0,30,60].map(d=>`<line x1="0" x2="${W}" y1="${Y(d)}" y2="${Y(d)}"/><text x="4" y="${Y(d)-4}">${d>0?"+":""}${d}°</text>`).join("")}</g>
  <g class="bgs">${bg}</g><g class="mw">${mw}</g>
  <g class="guides">${GUIDES.filter(g=>g[1]>BOT).map(g=>{const x=X(g[0]),y=Math.max(8,Y(g[1])),flip=x>W-110;return`<circle cx="${x}" cy="${y}" r="3.5"/><text x="${x+(flip?-8:8)}" y="${y+4}" ${flip?'text-anchor="end"':""}>${g[lang==="el"?3:2]}</text>`}).join("")}</g>
  ${pins}</svg></div>
 <div class="g-key"><span><i class="k-up"></i>${GT[lang].g_now}</span><span><i class="k-mw"></i>${GT[lang].g_mw}</span></div>`}

function renderGallery(){
 const names=Object.keys(gal),A=document.getElementById("albums"),V=document.getElementById("gviews"),P=document.getElementById("photos");
 if(!names.length){A.innerHTML=V.innerHTML="";P.innerHTML=`<p class="sub">${t("gal_empty")}</p>`;return}
 if(cur&&!gal[cur])cur="";
 A.innerHTML=[""].concat(names).map(n=>`<button class="btn ${n===cur?"":"ghost"}" data-a="${esc(n)}" aria-pressed="${n===cur}">${esc(n||t("all"))}</button>`).join("");
 V.innerHTML=["show","map"].map(v=>`<button data-v="${v}" aria-pressed="${v===gview}">${GT[lang]["v_"+v]}</button>`).join("");
 const list=(cur?[cur]:names).flatMap(n=>gal[n]).map(photoInfo);gl=list;
 P.innerHTML=gview==="map"?skyChart(list):exhibit(list);
 /* on narrow screens the map scrolls sideways: start at the photo you were looking at */
 const wrap=P.querySelector(".g-mapwrap"),pin=wrap&&([...wrap.querySelectorAll(".pin")].find(e=>e.dataset.pick===gsel)||wrap.querySelector(".pin"));
 if(pin){const r=pin.querySelector(".ring");wrap.scrollLeft=r.cx.baseVal.value/1200*wrap.scrollWidth-wrap.clientWidth/2}
 A.querySelectorAll("button").forEach(b=>b.onclick=()=>{cur=b.dataset.a;renderGallery()});
 V.querySelectorAll("button").forEach(b=>b.onclick=()=>{gview=b.dataset.v;renderGallery()});
 P.querySelectorAll("[data-pick]").forEach(b=>{const go=()=>{gsel=b.dataset.pick;gview="show";renderGallery()};b.onclick=go;b.onkeydown=e=>{if(b.tagName!=="BUTTON"&&(e.key==="Enter"||e.key===" ")){e.preventDefault();go()}}});
 P.querySelectorAll("[data-step]").forEach(b=>b.onclick=()=>{const i=list.findIndex(p=>p.src===gsel);gsel=list[(i+ +b.dataset.step+list.length)%list.length].src;renderGallery()});
 P.querySelectorAll("[data-open]").forEach(b=>b.onclick=()=>openLb(+b.dataset.open));
 P.querySelectorAll("[data-cmp]").forEach(b=>b.onclick=()=>{gcmp=!gcmp;gsweep=gcmp;renderGallery()});
 const cmp=P.querySelector(".g-cmp");if(cmp)wireCompare(cmp,gsweep);gsweep=false;
}

/* ===== BEFORE AND AFTER slider: drag anywhere on the photo, or focus the round knob and use the arrow keys.
   When it opens, the line sweeps from the right edge to the middle, uncovering the processed photo ===== */
function wireCompare(el,sweep){
 const knob=el.querySelector(".knob");let x=50,touched=false;
 const set=v=>{x=Math.min(100,Math.max(0,v));el.style.setProperty("--x",x+"%");knob.setAttribute("aria-valuenow",Math.round(x))};
 const at=e=>{const r=el.getBoundingClientRect();set((e.clientX-r.left)/r.width*100)};
 el.onpointerdown=e=>{touched=true;el.setPointerCapture(e.pointerId);if(e.pointerType==="mouse")at(e);el.onpointermove=at};
 el.onpointerup=el.onpointercancel=()=>{el.onpointermove=null};
 knob.onkeydown=e=>{const k={ArrowLeft:-5,ArrowRight:5,Home:-100,End:100}[e.key];if(k){e.preventDefault();touched=true;set(x+k)}};
 if(!sweep||matchMedia("(prefers-reduced-motion:reduce)").matches)return set(50);
 const t0=performance.now(),step=now=>{if(touched)return;const k=Math.min(1,(now-t0)/1200);set(100-50*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(step)};
 set(100);requestAnimationFrame(step)}

/* ===== FULL SCREEN with zoom: wheel, double click, pinch, drag. Arrows and swipe change photo ===== */
let gi=0,z=1,zx=0,zy=0;
const applyZoom=()=>{if(z<=1){z=1;zx=zy=0}lbImg.style.transform=`translate(${zx}px,${zy}px) scale(${z})`;lbImg.style.cursor=z>1?"grab":"zoom-in"};
function zoomAt(nz,cx,cy){nz=Math.min(8,Math.max(1,nz));const k=nz/z,ox=cx-innerWidth/2,oy=cy-innerHeight/2;zx=ox-(ox-zx)*k;zy=oy-(oy-zy)*k;z=nz;applyZoom()}
function openLb(n){if(!gl.length)return;gi=(n+gl.length)%gl.length;z=1;applyZoom();lbImg.src=gl[gi].src;lbImg.alt=gl[gi].title;
 lbCount.textContent=gl[gi].title+"  "+(gi+1)+" / "+gl.length+". "+GT[lang].g_hint;lightbox.classList.add("on")}
const closeLb=()=>lightbox.classList.remove("on");
lbPrev.onclick=e=>{e.stopPropagation();openLb(gi-1)};lbNext.onclick=e=>{e.stopPropagation();openLb(gi+1)};lbClose.onclick=closeLb;
lightbox.onclick=e=>{if(e.target===lightbox)closeLb()};
lightbox.addEventListener("wheel",e=>{e.preventDefault();zoomAt(z*(e.deltaY<0?1.2:1/1.2),e.clientX,e.clientY)},{passive:false});
lbImg.ondblclick=e=>zoomAt(z>1?1:3,e.clientX,e.clientY);lbImg.draggable=false;
{const touches=new Map();let start=0,dist=0;
 lbImg.onpointerdown=e=>{lbImg.setPointerCapture(e.pointerId);touches.set(e.pointerId,e);start=e.clientX;dist=0};
 lbImg.onpointermove=e=>{const old=touches.get(e.pointerId);if(!old)return;touches.set(e.pointerId,e);
  if(touches.size===2){const [a,b]=[...touches.values()],d=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);if(dist)zoomAt(z*d/dist,(a.clientX+b.clientX)/2,(a.clientY+b.clientY)/2);dist=d;start=null}
  else if(z>1){zx+=e.clientX-old.clientX;zy+=e.clientY-old.clientY;applyZoom()}};
 lbImg.onpointerup=lbImg.onpointercancel=e=>{touches.delete(e.pointerId);dist=0;if(z===1&&start!==null&&e.pointerType==="touch"){const dx=e.clientX-start;if(Math.abs(dx)>50)openLb(gi+(dx<0?1:-1))}}}
addEventListener("keydown",e=>{if(!lightbox.classList.contains("on"))return;if(e.key==="ArrowLeft")openLb(gi-1);if(e.key==="ArrowRight")openLb(gi+1);if(e.key==="Escape")closeLb();if(e.key==="+"||e.key==="=")zoomAt(z*1.4,innerWidth/2,innerHeight/2);if(e.key==="-")zoomAt(z/1.4,innerWidth/2,innerHeight/2)});
