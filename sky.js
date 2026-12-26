/* ===== NIGHT SKY LAYER between the Milky Way and the observatories (it turns together with the sky: see TURNING SKY in index.html)
   Twinkling stars in three depths. They shift gently with the mouse and with the scroll, so the sky feels deep.
   Shooting stars cross it from time to time.
   STARS sets how dense the sky is, GAP how often a shooting star appears, SHIFT how far the stars follow the mouse.
   If the system asks for reduced motion, the stars are drawn once and nothing moves. ===== */
(()=>{
const GAP=[1.5,5];          // seconds between shooting stars: shortest, longest
const STARS=1/2400;         // stars per square pixel (about 860 on a full HD screen, about 140 on a phone)
const DEPTH=[.25,.55,1];    // how much each layer moves: far, middle, near
const SHIFT=24;             // largest mouse shift in pixels, for the nearest layer
const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
const cv=document.createElement("canvas"),c=cv.getContext("2d");
document.querySelector("#neb .land").before(cv);
let W=0,H=0,stars=[],list=[],wait=1,last=0,mx=0,my=0,px=0,py=0;

/* star colours as a telescope shows them: blue white, white, warm white, gold */
const TINTS=[[196,216,255],[255,255,255],[255,255,255],[255,242,222],[255,212,160]];
/* each star is a small glowing dot (the last one, green, is the head of a shooting star), painted once per colour and reused (much faster than drawing every glow) */
const dot=[...TINTS,[150,255,205]].map(([r,g,b])=>{const s=document.createElement("canvas");s.width=s.height=32;const x=s.getContext("2d"),gr=x.createRadialGradient(16,16,0,16,16,16);
 gr.addColorStop(0,`rgba(${r},${g},${b},1)`);gr.addColorStop(.2,`rgba(${r},${g},${b},.8)`);gr.addColorStop(.5,`rgba(${r},${g},${b},.15)`);gr.addColorStop(1,`rgba(${r},${g},${b},0)`);
 x.fillStyle=gr;x.fillRect(0,0,32,32);return s});
/* the brightest stars get thin diffraction spikes, like in a photo through a reflector telescope */
const spike=(()=>{const s=document.createElement("canvas");s.width=s.height=64;const x=s.getContext("2d");
 for(const v of[0,1]){const g=v?x.createLinearGradient(32,0,32,64):x.createLinearGradient(0,32,64,32);
  g.addColorStop(0,"rgba(220,232,255,0)");g.addColorStop(.5,"rgba(220,232,255,.9)");g.addColorStop(1,"rgba(220,232,255,0)");x.fillStyle=g;v?x.fillRect(31.4,0,1.2,64):x.fillRect(0,31.4,64,1.2)}
 return s})();

function makeStars(){
 const n=Math.min(1100,Math.round(W*H*STARS));stars=[];
 for(let i=0;i<n;i++){const r=Math.random(),l=r<.55?0:r<.87?1:2,big=Math.random()<.02;
  stars.push({x:Math.random(),y:Math.random(),l,tint:Math.random()*TINTS.length|0,
   s:big?8+Math.random()*4:(2+l*1.5)*(.7+Math.random()*.6),   // size in pixels, glow included
   a:big?.9:.3+Math.random()*.5,                               // brightness
   sp:.5+Math.random()*2.5,ph:Math.random()*7,                 // twinkle speed and starting point
   tw:big?.25:.25+Math.random()*.5,big})}}                     // how deep the twinkle goes

function spawn(){
 const a=(150-Math.random()*25)*Math.PI/180,v=700+Math.random()*600;      // falling down and to the left
 list.push({x:W*(.2+Math.random()*.9),y:H*Math.random()*.45,vx:Math.cos(a)*v,vy:Math.sin(a)*v,
  len:110+Math.random()*160,life:.6+Math.random()*.7,w:.8+Math.random()*.9,b:.3+Math.random()*.35,t:0})}   // w: thickness, b: brightness

function size(){
 const d=Math.min(devicePixelRatio||1,2),w=cv.clientWidth,h=cv.clientHeight;if(w===W&&h===H)return false;
 const remake=w!==W;W=w;H=h;cv.width=w*d;cv.height=h*d;c.setTransform(d,0,0,d,0,0);
 if(remake||!stars.length)makeStars();   // phones change height when the address bar hides: keep the same stars then
 return true}

function drawStars(T){
 const sc=still?0:sy;
 for(const st of stars){
  const k=DEPTH[st.l];
  let x=st.x*W-px*SHIFT*k+T*k*.8,y=st.y*H-py*SHIFT*k-sc*.05*k;   // mouse, a slow westward drift, and the scroll
  x=(x%W+W)%W;y=(y%H+H)%H;
  const a=still?st.a:st.a*(1-st.tw*(.5+.5*Math.sin(T*st.sp+st.ph)));
  c.globalAlpha=a;c.drawImage(dot[st.tint],x-st.s/2,y-st.s/2,st.s,st.s);
  if(st.big){c.globalAlpha=a*.45;c.drawImage(spike,x-st.s*1.6,y-st.s*1.6,st.s*3.2,st.s*3.2)}}
 c.globalAlpha=1}

/* measuring the page is slow, so it happens only after the size really changed */
let resized=true,sy=scrollY;
addEventListener("scroll",()=>sy=scrollY,{passive:true});
function frame(now){
 requestAnimationFrame(frame);
 const dt=Math.min(.05,(now-last)/1000);last=now;if(resized){resized=false;size()}
 px+=(mx-px)*.05;py+=(my-py)*.05;        // the stars follow the mouse softly, never jump
 c.clearRect(0,0,W,H);drawStars(now/1000);
 if((wait-=dt)<=0){spawn();wait=GAP[0]+Math.random()*(GAP[1]-GAP[0])}
 list=list.filter(s=>(s.t+=dt)<s.life);
 for(const s of list){
  const x=s.x+s.vx*s.t,y=s.y+s.vy*s.t,a=s.b*Math.sin(Math.PI*s.t/s.life),v=Math.hypot(s.vx,s.vy),k=s.len*Math.min(1,s.t*4)/v,nx=-s.vy/v*s.w,ny=s.vx/v*s.w,
   tx=x-s.vx*k,ty=y-s.vy*k,g=c.createLinearGradient(x,y,tx,ty);
  /* real meteors glow green at the front (hot magnesium, nickel and oxygen) and the tail thins out to nothing */
  g.addColorStop(0,`rgba(175,255,215,${a})`);g.addColorStop(.25,`rgba(105,225,165,${a*.55})`);g.addColorStop(1,"rgba(90,190,150,0)");
  c.fillStyle=g;c.beginPath();c.moveTo(x+nx,y+ny);c.lineTo(tx,ty);c.lineTo(x-nx,y-ny);c.fill();
  const h=s.w*7;c.globalAlpha=a;c.drawImage(dot[TINTS.length],x-h/2,y-h/2,h,h);c.globalAlpha=1}
}

if(still){const paint=()=>{if(size()){c.clearRect(0,0,W,H);drawStars(0)}};paint();addEventListener("resize",paint);return}
addEventListener("pointermove",e=>{if(e.pointerType!=="mouse")return;mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1},{passive:true});
document.documentElement.addEventListener("mouseleave",()=>{mx=my=0});
new ResizeObserver(()=>resized=true).observe(cv);
requestAnimationFrame(frame);
})();
