/* ===== BACKGROUND MUSIC: plays audio.mp3 on a loop. Off until the visitor presses the button.
   To change the music: replace audio.mp3. To remove it: delete this file, audio.mp3 and the <script> line in index.html ===== */
(()=>{
if(!matchMedia("(hover:hover) and (pointer:fine)").matches)return;   // computers only: no button on phones and tablets
const VOLUME=.5,FADE=2000;   // loudness (0 to 1) and fade in/out in milliseconds

const css=document.createElement("style");
css.textContent=`#amb{position:fixed;left:clamp(16px,3vw,32px);bottom:clamp(16px,3vw,32px);z-index:60;width:38px;height:38px;border-radius:50%;display:grid;place-items:center;cursor:pointer;background:rgba(255,255,255,.06);color:rgba(255,255,255,.6);border:1px solid rgba(255,255,255,.14);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);opacity:.75;transition:opacity .3s,background .3s,color .3s}
#amb:hover{opacity:1;color:#fff;background:rgba(255,255,255,.14)}
#amb[aria-pressed=true] .off,#amb[aria-pressed=false] .on{display:none}`;   /* same look as the back to top button (#toTop) */
document.head.append(css);

const btn=document.createElement("button");
btn.id="amb";btn.type="button";btn.setAttribute("aria-pressed","false");
btn.innerHTML=`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path class="on" d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/><path class="off" d="m16 9 6 6m0-6-6 6"/></svg>`;
document.body.append(btn);
const label=()=>{btn.title=document.documentElement.lang==="el"?"Μουσική":"Music";btn.setAttribute("aria-label",btn.title)};
new MutationObserver(label).observe(document.documentElement,{attributeFilter:["lang"]});
label();

const music=new Audio();
music.preload="none";music.src="audio.mp3";music.loop=true;   // downloaded only when the button is pressed
let on=false,timer;

function fade(to,done){
 clearInterval(timer);
 const from=music.volume,start=Date.now();
 timer=setInterval(()=>{
  const k=Math.min(1,(Date.now()-start)/FADE);
  music.volume=from+(to-from)*k;
  if(k===1){clearInterval(timer);if(done)done()}
 },50);
}
const show=()=>btn.setAttribute("aria-pressed",on);

btn.onclick=()=>{
 on=!on;show();
 if(!on)return fade(0,()=>music.pause());
 if(music.paused)music.volume=0;
 music.play().then(()=>{if(on)fade(VOLUME)}).catch(()=>{on=false;show()});
};
/* quiet while the visitor is on another tab */
document.addEventListener("visibilitychange",()=>{if(on)document.hidden?music.pause():music.play().catch(()=>{})});
})();
