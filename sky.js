/* ===== SHOOTING STARS over the Milky Way photo (the photo itself does not move)
   Change GAP to get more or fewer of them. They stay off if the system asks for reduced motion. ===== */
(()=>{
const GAP=[1.5,5];          // seconds between shooting stars: shortest, longest
if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
const cv=document.createElement("canvas"),c=cv.getContext("2d");
document.getElementById("neb").appendChild(cv);
let W=0,H=0,list=[],wait=1,last=0;
function spawn(){
 const a=(150-Math.random()*25)*Math.PI/180,v=700+Math.random()*600;      // falling down and to the left
 list.push({x:W*(.2+Math.random()*.9),y:H*Math.random()*.45,vx:Math.cos(a)*v,vy:Math.sin(a)*v,
  len:110+Math.random()*160,life:.6+Math.random()*.7,w:1.2+Math.random()*1.4,t:0})}
function frame(now){
 requestAnimationFrame(frame);
 const dt=Math.min(.05,(now-last)/1000);last=now;
 const d=Math.min(devicePixelRatio||1,2),w=cv.clientWidth,h=cv.clientHeight;
 if(w!==W||h!==H){W=w;H=h;cv.width=w*d;cv.height=h*d;c.setTransform(d,0,0,d,0,0)}
 c.clearRect(0,0,W,H);
 if((wait-=dt)<=0){spawn();wait=GAP[0]+Math.random()*(GAP[1]-GAP[0])}
 list=list.filter(s=>(s.t+=dt)<s.life);
 for(const s of list){
  const x=s.x+s.vx*s.t,y=s.y+s.vy*s.t,a=Math.sin(Math.PI*s.t/s.life),k=s.len*Math.min(1,s.t*4)/Math.hypot(s.vx,s.vy),
   tx=x-s.vx*k,ty=y-s.vy*k,g=c.createLinearGradient(x,y,tx,ty);
  g.addColorStop(0,`rgba(255,255,255,${a})`);g.addColorStop(.3,`rgba(180,208,255,${a*.6})`);g.addColorStop(1,"rgba(180,208,255,0)");
  c.strokeStyle=g;c.lineWidth=s.w;c.lineCap="round";c.beginPath();c.moveTo(x,y);c.lineTo(tx,ty);c.stroke();
  c.fillStyle=`rgba(255,255,255,${a})`;c.beginPath();c.arc(x,y,s.w,0,7);c.fill()}
}
requestAnimationFrame(frame);
})();
