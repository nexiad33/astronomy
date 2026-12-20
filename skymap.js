/* ===== "WHERE IN THE SKY": a flat star map you can zoom and move around.
   skyChart(list) builds it, wireMap() brings it to life. Stars and lines come from constellations.js, the drawings from
   constellation-art.webp: Stellarium's artwork (Free Art License), laid onto this flat map.
   Each photo has a dot at the exact place of its object, and the picture sits next to the dot ===== */
const SKY={W:1200,H:550,TOP:90,BOT:-60,LEFT:21,MAXZOOM:14};   // map units; the left edge of the map is at 21h
const skyX=ra=>((SKY.LEFT-ra+24)%24)/24*SKY.W,skyY=dec=>(SKY.TOP-dec)/(SKY.TOP-SKY.BOT)*SKY.H;
let skyView={zoom:1,cx:SKY.W/2,cy:SKY.H/2},skyPins=[],skyArt=true;   // remembered while you look around the gallery

const skyCoords=(ra,dec)=>{const m=Math.round(ra*60)%1440,d=Math.round(Math.abs(dec)*60);
 return`${lang==="el"?"ΟΑ":"RA"} ${Math.floor(m/60)}h ${String(m%60).padStart(2,"0")}m · ${lang==="el"?"Απόκλ.":"Dec"} ${dec<0?"−":"+"}${Math.floor(d/60)}° ${String(d%60).padStart(2,"0")}′`};

/* a path through points of the sky [hours, degrees]; a step over the edge of the map is drawn on both sides */
function skyPath(points){
 const W=SKY.W;let d="";
 points.slice(1).forEach((b,i)=>{const a=points[i],x1=skyX(a[0]);let x2=skyX(b[0]);
  const wrap=x2-x1>W/2?-W:x1-x2>W/2?W:0;x2+=wrap;
  (wrap?[0,-wrap]:[0]).forEach(k=>d+=`M${(x1+k).toFixed(1)} ${skyY(a[1]).toFixed(1)}L${(x2+k).toFixed(1)} ${skyY(b[1]).toFixed(1)}`)});
 return d}

function skyChart(list){
 const{W,H,BOT,LEFT}=SKY;
 /* the Milky Way: a soft band along the plane of our galaxy */
 const NGPRA=192.85948*RAD,NGPD=27.12825*RAD,LN=122.93192*RAD;
 const galaxy=l=>{const dl=LN-l*RAD,dec=Math.asin(Math.cos(NGPD)*Math.cos(dl)),ra=NGPRA+Math.atan2(Math.sin(dl),-Math.sin(NGPD)*Math.cos(dl));return[((ra/RAD/15)%24+24)%24,dec/RAD]};
 const mw=skyPath([...Array(181)].map((_,i)=>galaxy(i*2)));
 /* the horizon right now: for each hour of right ascension, the declination that sits exactly on it */
 const lst=RAD*(280.16+360.9856235*jd(Date.now())+LNG),lat=RAD*(Math.abs(LAT)<.5?.5:LAT);
 let up=`M0 ${lat>0?0:H}`;
 for(let x=0;x<=W;x+=6){const ra=(LEFT-x/W*24)*15*RAD,dec=Math.atan(-Math.cos(lst-ra)/Math.tan(lat))/RAD;up+=`L${x} ${Math.min(H,Math.max(0,skyY(dec))).toFixed(1)}`}
 up+=`L${W} ${lat>0?0:H}Z`;
 /* stars in four brightness groups, each dot keeps the same size on screen at any zoom */
 const stars=["","","",""];
 MAPSTARS.forEach(([ra,dec,m])=>{if(dec>BOT)stars[m<2?0:m<3.5?1:m<4.8?2:3]+=`M${skyX(ra).toFixed(1)} ${skyY(dec).toFixed(1)}h0`});
 /* constellation lines and names; the ones with a photo are brighter and always named */
 const shown={};list.forEach(p=>{if(p.obj)shown[p.obj.con.en]=p.obj.con[lang]});
 let cons="",own="",names="";
 for(const[name,c]of Object.entries(CONSTELLATIONS)){
  const d=c.l.map(skyPath).join("");if(shown[name])own+=d;else cons+=d;
  names+=`<text class="${shown[name]?"own":""}" data-x="${skyX(c.at[0]).toFixed(1)}" data-y="${skyY(c.at[1]).toFixed(1)}">${shown[name]||(lang==="el"?c.el:name)}</text>`;
 }
 skyPins=list.filter(p=>p.obj).map(p=>({p,x:skyX(p.obj.ra),y:skyY(p.obj.dec)}));
 const pins=skyPins.map(({p},i)=>`<g class="pin" role="button" tabindex="0" data-pick="${p.src}" data-i="${i}" aria-label="${esc(p.title)}">
   <line/><circle class="spot" r="3.5"/><g class="bubble"><clipPath id="clip${i}"><circle/></clipPath><image href="${p.thumb}" preserveAspectRatio="xMidYMid slice" clip-path="url(#clip${i})"/>
   <circle class="ring"/><text>${p.obj.code}</text></g></g>`).join("");
 const btn=(z,label,text)=>`<button type="button" data-z="${z}" aria-label="${label}" title="${label}">${text}</button>`;
 return `<p class="sub g-mapsub">${GT[lang].g_map} ${GT[lang].g_hint}.</p>
 <div class="g-mapwrap"><svg class="g-map" viewBox="0 0 ${W} ${H}" tabindex="0" aria-label="${GT[lang].v_map}">
  <rect class="sky" width="${W}" height="${H}"/><path class="up" d="${up}"/>
  <image class="art" href="constellation-art.webp" width="${W}" height="${H}" preserveAspectRatio="none" style="${skyArt?"":"display:none"}"/>${[34,26,18,11,5].map(w=>`<path class="mw" style="stroke-width:${w}" d="${mw}"/>`).join("")}
  <g class="grid">${[...Array(12)].map((_,i)=>`<line x1="${skyX(i*2)}" x2="${skyX(i*2)}" y1="0" y2="${H}"/>`).join("")}${[-30,0,30,60].map(d=>`<line x1="0" x2="${W}" y1="${skyY(d)}" y2="${skyY(d)}"/>`).join("")}</g>
  <g class="gridnames">${[...Array(12)].map((_,i)=>`<text data-ra="${i*2}">${i*2}h</text>`).join("")}${[-30,0,30,60].map(d=>`<text data-dec="${d}">${d>0?"+":""}${d}°</text>`).join("")}</g>
  <path class="cons" d="${cons}"/><path class="cons own" d="${own}"/>
  ${stars.map((d,i)=>`<path class="st s${i}" d="${d}"/>`).join("")}
  <g class="connames">${names}</g>
  <g class="guides">${GUIDES.filter(g=>g[1]>BOT).map(g=>`<g data-x="${skyX(g[0])}" data-y="${skyY(g[1])}"><circle r="3.5"/><text x="8" y="4">${g[lang==="el"?3:2]}</text></g>`).join("")}</g>
  ${pins}</svg>
  <div class="g-mapctl">${btn(1.6,t("zoom_in"),"+")}${btn(1/1.6,t("zoom_out"),"−")}${btn(0,t("zoom_reset"),"⟲")}<button type="button" data-art aria-pressed="${skyArt}" aria-label="${lang==="el"?"Σχέδια αστερισμών":"Constellation art"}" title="${lang==="el"?"Σχέδια αστερισμών":"Constellation art"}">♌︎</button><button type="button" data-full aria-pressed="false" aria-label="${lang==="el"?"Πλήρης οθόνη":"Full screen"}" title="${lang==="el"?"Πλήρης οθόνη":"Full screen"}">⛶</button></div>
  <output class="g-coord"></output></div>
 <div class="g-key"><span><i class="k-up"></i>${GT[lang].g_now}</span><span><i class="k-mw"></i>${GT[lang].g_mw}</span>
  <span class="g-credit">${lang==="el"?"Γραμμές και σχέδια αστερισμών":"Constellation lines and art"}: <a href="https://stellarium.org" target="_blank" rel="noopener">Stellarium</a> (<a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>, <a href="https://artlibre.org/licence/lal/en/" target="_blank" rel="noopener">Free Art License</a>)</span></div>`}

function wireMap(wrap){
 const{W,H,MAXZOOM}=SKY,svg=wrap.querySelector("svg"),out=wrap.querySelector(".g-coord");
 const all=s=>[...svg.querySelectorAll(s)],pins=all(".pin"),guides=all(".guides>g"),grid=all(".gridnames text"),names=svg.querySelector(".connames");
 const isFull=()=>wrap.classList.contains("full");
 let cw=0,ch=0,s=1,ox=0,oy=0,drawn=0;   // s: screen pixels per map unit; ox,oy: map point at the top left corner
 const base=()=>Math.max(cw/W,ch/H);    // zoom 1: the map fills the box

 /* put every picture next to its dot without covering other pictures or dots. Depends on the zoom only, so nothing jumps while you drag */
 function layout(){
  const R=cw<600?26:36,placed=[],dots=skyPins.map(q=>[q.x*s,q.y*s]);
  const stars=guides.map(g=>[g.dataset.x*s+24,g.dataset.y*s]);   // the named stars stay readable
  pins.forEach((g,i)=>{
   const[ex,ey]=dots[i];let best=null;
   for(const d of[R+32,R+62,R+105,R+160,R+225,R+300]){   // far enough for the dot to show under the code
    for(const a of[-90,-45,-135,0,180,45,135,90]){
     const x=ex+d*Math.cos(a*Math.PI/180),y=ey+d*Math.sin(a*Math.PI/180);
     if(x<R+2||x>W*s-R-2||y<R+2||y>H*s-R-18)continue;
     if(placed.every(q=>Math.hypot(q[0]-x,(q[1]-y)*.85)>2*R+4)&&dots.every(q=>Math.hypot(q[0]-x,(q[1]-y)*.8)>R+6)&&stars.every(q=>Math.abs(q[0]-x)>R+24||Math.abs(q[1]-y)>R+10)){best=[x,y];break}
    }
    if(best)break;
   }
   const[x,y]=best||[ex,ey-R-32];placed.push([x,y]);
   const dx=x-ex,dy=y-ey,$=q=>g.querySelector(q),set=(e,o)=>{for(const k in o)e.setAttribute(k,o[k])};
   g.setAttribute("transform",`translate(${skyPins[i].x} ${skyPins[i].y}) scale(${1/s})`);
   set($("line"),{x2:dx,y2:dy});set($(".bubble"),{transform:`translate(${dx} ${dy})`});
   set($("clipPath circle"),{r:R-1});set($("image"),{x:-R,y:-R,width:2*R,height:2*R});set($(".ring"),{r:R});set($("text"),{y:R+15});
  });
  guides.forEach(g=>g.setAttribute("transform",`translate(${g.dataset.x} ${g.dataset.y}) scale(${1/s})`));
  /* a constellation name that ends up under a picture moves to the nearest free spot */
  all(".connames text").forEach(t=>{
   const x=+t.dataset.x,y=+t.dataset.y,hw=t.textContent.length*3.8;
   const spot=[[0,0],[0,-28],[0,28],[-70,0],[70,0],[0,-56],[0,56],[-70,-40],[70,-40],[-70,40],[70,40],[0,-90],[0,90]].find(([dx,dy])=>placed.every(q=>Math.abs(q[0]-x*s-dx)>R+hw||y*s+dy<q[1]-R-6||y*s+dy>q[1]+R+28))||[0,0];
   t.setAttribute("x",x+spot[0]/s);t.setAttribute("y",y+spot[1]/s);
  });
  names.style.fontSize=13/s+"px";names.style.strokeWidth=3/s+"px";
  svg.classList.toggle("close",skyView.zoom>=2.2);
 }

 function draw(){
  if(!cw)return;
  skyView.zoom=Math.min(MAXZOOM,Math.max(1,skyView.zoom));s=base()*skyView.zoom;
  const vw=cw/s,vh=ch/s;
  skyView.cx=Math.min(W-vw/2,Math.max(vw/2,skyView.cx));skyView.cy=Math.min(H-vh/2,Math.max(vh/2,skyView.cy));
  ox=skyView.cx-vw/2;oy=skyView.cy-vh/2;
  svg.setAttribute("viewBox",`${ox} ${oy} ${vw} ${vh}`);
  if(drawn!==s){drawn=s;layout()}
  grid.forEach(t=>{const ra=t.dataset.ra,x=ra!==undefined?skyX(+ra)+4/s:ox+4/s,y=ra!==undefined?oy+vh-6/s:skyY(+t.dataset.dec)-4/s;
   t.setAttribute("x",x);t.setAttribute("y",y);t.style.fontSize=12/s+"px"});
  svg.style.touchAction=skyView.zoom>1.01||isFull()?"none":"pan-y";   // on touch screens the page still scrolls until you zoom in
 }
 /* zoom by a factor, keeping the point under (px,py) where it is */
 function zoom(f,px=cw/2,py=ch/2){
  const mx=ox+px/s,my=oy+py/s,z=Math.min(MAXZOOM,Math.max(1,skyView.zoom*f)),n=base()*z;
  skyView={zoom:z,cx:mx+(cw/2-px)/n,cy:my+(ch/2-py)/n};draw();
 }
 const move=(dx,dy)=>{skyView.cx-=dx/s;skyView.cy-=dy/s;draw()};
 const local=e=>{const r=svg.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};

 svg.addEventListener("wheel",e=>{if(e.deltaY>0&&skyView.zoom<=1&&!isFull())return;e.preventDefault();zoom(Math.exp(-e.deltaY*(e.deltaMode?.05:.0018)),...local(e))},{passive:false});
 svg.ondblclick=e=>{if(!e.target.closest(".pin"))zoom(1.8,...local(e))};
 const fingers=new Map();let dragged=false,start=null;
 svg.onpointerdown=e=>{if(!fingers.size){dragged=false;start=local(e)}fingers.set(e.pointerId,local(e))};
 svg.onpointermove=e=>{
  const p=local(e),was=fingers.get(e.pointerId);
  const pin=e.target.closest(".pin"),o=pin&&skyPins[pin.dataset.i].p.obj,mx=ox+p[0]/s,my=oy+p[1]/s;
  out.textContent=o?`${o.code} · ${skyCoords(o.ra,o.dec)}`:skyCoords((SKY.LEFT-mx/W*24+24)%24,SKY.TOP-my/H*(SKY.TOP-SKY.BOT));
  if(!was)return;
  if(!dragged&&fingers.size===1&&Math.hypot(p[0]-start[0],p[1]-start[1])<6)return;
  if(!dragged){dragged=true;svg.classList.add("drag")}
  svg.setPointerCapture(e.pointerId);
  const other=[...fingers].find(([id])=>id!==e.pointerId);
  fingers.set(e.pointerId,p);
  if(!other)return move(p[0]-was[0],p[1]-was[1]);
  /* two fingers: pinch to zoom, move both to pan */
  const q=other[1],d0=Math.hypot(was[0]-q[0],was[1]-q[1]),d1=Math.hypot(p[0]-q[0],p[1]-q[1]);
  if(d0)zoom(d1/d0,(p[0]+q[0])/2,(p[1]+q[1])/2);
  move((p[0]-was[0])/2,(p[1]-was[1])/2);
 };
 svg.onpointerup=svg.onpointercancel=svg.onpointerleave=e=>{fingers.delete(e.pointerId);if(!fingers.size)svg.classList.remove("drag")};
 svg.addEventListener("click",e=>{if(dragged){e.stopPropagation();dragged=false}},true);   // letting go after a drag does not open a photo
 svg.onkeydown=e=>{const k={ArrowLeft:[60,0],ArrowRight:[-60,0],ArrowUp:[0,60],ArrowDown:[0,-60]}[e.key];
  if(k)move(...k);else if(e.key==="+"||e.key==="=")zoom(1.6);else if(e.key==="-")zoom(1/1.6);else return;e.preventDefault()};
 wrap.querySelectorAll("[data-z]").forEach(b=>b.onclick=()=>{const f=+b.dataset.z;if(f)zoom(f);else{skyView={zoom:1,cx:W/2,cy:H/2};draw()}});
 /* full screen. Where the browser cannot do it (iPhone), the map just covers the window */
 const full=wrap.querySelector("[data-full]");
 function setFull(on){
  wrap.classList.toggle("full",on);full.setAttribute("aria-pressed",on);
  if(on){if(wrap.requestFullscreen)wrap.requestFullscreen().catch(()=>{});svg.focus({preventScroll:true})}
  else if(document.fullscreenElement===wrap)document.exitFullscreen();
  fit();
 }
 full.onclick=()=>setFull(!isFull());
 wrap.onkeydown=e=>{if(e.key==="Escape"&&isFull())setFull(false)};
 wrap.onfullscreenchange=()=>{if(!document.fullscreenElement&&isFull())setFull(false)};
 const art=wrap.querySelector("[data-art]");
 art.onclick=()=>{skyArt=!skyArt;art.setAttribute("aria-pressed",skyArt);svg.querySelector(".art").style.display=skyArt?"":"none"};
 const fit=()=>{cw=svg.clientWidth;ch=svg.clientHeight;drawn=0;draw()};
 fit();new ResizeObserver(fit).observe(svg);
}
