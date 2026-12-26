
const regionFlags = {
 WORLD:"🌐", US:"🇺🇸", EU:"🇪🇺", ME:"🌍",
 KR:"🇰🇷", CN:"🇨🇳", JP:"🇯🇵", GB:"🇬🇧",
 IN:"🇮🇳", DE:"🇩🇪", FR:"🇫🇷", CA:"🇨🇦",
 RU:"🇷🇺", UA:"🇺🇦", AU:"🇦🇺", MX:"🇲🇽",
 BR:"🇧🇷", TW:"🇹🇼", VE:"🇻🇪"
};

"use strict";
// Orthographic globe, with an equirectangular NASA Blue Marble basemap.
// Camera and marker positions use the same spherical coordinate transform.
const camera={lon:-30,lat:25,zoom:1};
const layerColors={policy:"#52d8f7",trade:"#ffbd5c",industry:"#b699ff",market:"#63efb0",macro:"#81a8ff",energy:"#ff8c64",geo:"#f8799a"};
let earthTexture=null,texturePromise=null;
const rad=Math.PI/180;
function loadEarth(){
 if(texturePromise)return texturePromise;
 texturePromise=new Promise((resolve,reject)=>{
  const img=new Image();
  img.onload=()=>{const c=document.createElement("canvas");c.width=2048;c.height=1024;const g=c.getContext("2d",{willReadFrequently:true});g.drawImage(img,0,0,c.width,c.height);earthTexture=g.getImageData(0,0,c.width,c.height);resolve(earthTexture)};
  img.onerror=reject;img.src="earth.jpg";
 });return texturePromise;
}
function groupRegions(items){
 const counts={};for(const r of items)for(const k of r.regions){if(!regions[k])continue;const a=counts[k]||(counts[k]={n:0,types:{}});a.n++;a.types[r.layer]=(a.types[r.layer]||0)+1;}
 return counts;
}
function globeMarkup(items){
 const counts=groupRegions(items);
 return '<div class="globe-stage"><div class="globe-hud"><span class="hud-dot"></span> EARTH / ORTHOGRAPHIC <small>HISTORICAL RESEARCH</small></div><div class="globe-actions"><button id="zoomIn" aria-label="Zoom in">+</button><button id="zoomOut" aria-label="Zoom out">−</button><button id="globeReset" aria-label="Reset globe orientation">⌖</button></div><canvas id="earthCanvas" tabindex="0" aria-label="Rotatable globe. Arrow keys rotate; plus and minus zoom."></canvas><div id="globeMarkers"></div><span class="globe-instructions">Drag to rotate · Scroll to zoom</span><span class="globe-coord" id="globeCoord"></span><div id="globeError" hidden>Earth imagery unavailable. Use the region buttons below.</div></div><div class="geo-strip"><span class="geo-label">REGIONS</span>'+Object.entries(counts).map(([k,o])=>'<button class="region-chip '+(state.region===k?"chosen":"")+'" data-region="'+k+'"><span class="region-flag" aria-hidden="true">'+(regionFlags[k]||"🌐")+'</span>'+safe(regions[k][0])+' <b>'+o.n+'</b></button>').join("")+(Object.keys(counts).length?'':'<span>No regions for this selection</span>')+'</div>';
}
function focusRegion(k){if(k!=="all"&&k!=="WORLD"&&regions[k]){camera.lon=regions[k][1];camera.lat=regions[k][2];camera.zoom=1}}
function initGlobe(items,onRegion){
 const canvas=document.querySelector("#earthCanvas");if(!canvas)return;
 const stage=canvas.parentElement,ctx=canvas.getContext("2d"),markerBox=document.querySelector("#globeMarkers"),coord=document.querySelector("#globeCoord");
 const counts=groupRegions(items),buffer=document.createElement("canvas"),bg=buffer.getContext("2d");
 const markerEls=[];
 for(const [k,o] of Object.entries(counts)){if(k==="WORLD")continue;const key=Object.keys(o.types).sort((a,b)=>o.types[b]-o.types[a])[0];const b=document.createElement("button");b.className="globe-pin"+(state.region===k?" chosen":"");b.style.setProperty("--pin",layerColors[key]||"#77e4dc");b.setAttribute("aria-label",regions[k][0]+": "+o.n+" topics");b.innerHTML='<span class="pin-count">'+o.n+'</span><span class="pin-name">'+safe(regions[k][0])+'</span>';b.onclick=e=>{e.stopPropagation();if(onRegion){onRegion(k);return}state.region=state.region===k?"all":k;state.event=null;atlas()};markerBox.append(b);markerEls.push([k,b]);}
 let W=0,H=0,R=0,frame=0,drag=null,surface=null,cacheR=-1;
 function layout(){if(!canvas.isConnected)return;W=Math.max(1,stage.clientWidth);H=Math.max(1,stage.clientHeight);canvas.width=W;canvas.height=H;requestDraw()}
 function requestDraw(){if(!frame)frame=requestAnimationFrame(()=>{frame=0;if(canvas.isConnected)draw()})}
 function projectPin(lon,lat){let L=(lon-camera.lon)*rad,P=lat*rad,C=camera.lat*rad;let x=Math.cos(P)*Math.sin(L),y=Math.sin(P)*Math.cos(C)-Math.cos(P)*Math.cos(L)*Math.sin(C),z=Math.sin(P)*Math.sin(C)+Math.cos(P)*Math.cos(L)*Math.cos(C);return [W/2+x*R,H/2-y*R,z]}
 function draw(){
  if(!W||!H)return;ctx.clearRect(0,0,W,H);R=Math.min(W*.41,H*.45)*camera.zoom;
  const cx=W/2,cy=H/2;const glow=ctx.createRadialGradient(cx,cy,R*.84,cx,cy,R*1.12);glow.addColorStop(0,"rgba(0,0,0,0)");glow.addColorStop(.73,"rgba(22,107,194,.25)");glow.addColorStop(1,"rgba(0,0,0,0)");ctx.fillStyle=glow;ctx.fillRect(0,0,W,H);
  if(earthTexture){
   // Render only the disk at a capped raster resolution for responsive rotation.
   const S=Math.max(100,Math.min(700,Math.ceil(R*2))),T=earthTexture.data,TW=earthTexture.width,TH=earthTexture.height;
   if(cacheR!==S){cacheR=S;buffer.width=buffer.height=S;surface=new Float32Array(S*S*3);let half=S/2;for(let j=0;j<S;j++)for(let i=0;i<S;i++){let x=(i+.5-half)/half,y=(half-j-.5)/half,z2=1-x*x-y*y,n=(j*S+i)*3;surface[n]=x;surface[n+1]=y;surface[n+2]=z2>=0?Math.sqrt(z2):-1}}
   const im=bg.createImageData(S,S),d=im.data,cl=Math.cos(camera.lat*rad),sl=Math.sin(camera.lat*rad),center=camera.lon*rad;
   for(let n=0,p=0;n<surface.length;n+=3,p+=4){let x=surface[n],y=surface[n+1],z=surface[n+2];if(z<0)continue;let latitude=Math.asin(Math.max(-1,Math.min(1,y*cl+z*sl))),longitude=center+Math.atan2(x,z*cl-y*sl);let u=((longitude/(2*Math.PI)+.5)%1+1)%1,v=.5-latitude/Math.PI;let q=(Math.min(TH-1,Math.max(0,Math.floor(v*TH)))*TW+Math.floor(u*TW))*4;let light=.48+.52*Math.max(0,-x*.42+y*.32+z*.82),rim=Math.pow(1-z,3)*.55;d[p]=Math.min(255,T[q]*light*.85+rim*20);d[p+1]=Math.min(255,T[q+1]*light*.94+rim*75);d[p+2]=Math.min(255,T[q+2]*light*1.05+rim*155);d[p+3]=255}
   bg.putImageData(im,0,0);ctx.drawImage(buffer,cx-R,cy-R,R*2,R*2);
  }else{ctx.fillStyle="#0d253d";ctx.beginPath();ctx.arc(cx,cy,R,0,2*Math.PI);ctx.fill()}
  ctx.beginPath();ctx.arc(cx,cy,R,0,Math.PI*2);ctx.strokeStyle="#62b5e8";ctx.lineWidth=1.1;ctx.stroke();
  for(const [k,b] of markerEls){const [x,y,z]=projectPin(regions[k][1],regions[k][2]);b.hidden=z<.07||x<0||x>W||y<0||y>H;b.style.left=x+"px";b.style.top=y+"px"}
  coord.textContent=Math.abs(camera.lat).toFixed(1)+"° "+(camera.lat>=0?"N":"S")+" / "+Math.abs(camera.lon).toFixed(1)+"° "+(camera.lon>=0?"E":"W");
 }
 function spin(dx,dy){camera.lon=((camera.lon+dx+540)%360)-180;camera.lat=Math.min(85,Math.max(-85,camera.lat+dy));requestDraw()}
 function zoom(d){camera.zoom=Math.max(.72,Math.min(1.55,camera.zoom+d));requestDraw()}
 canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId);canvas.classList.add("dragging")};
 canvas.onpointermove=e=>{if(!drag)return;spin(-(e.clientX-drag[0])*.42/camera.zoom,(e.clientY-drag[1])*.42/camera.zoom);drag=[e.clientX,e.clientY]};
 canvas.onpointerup=canvas.onpointercancel=()=>{drag=null;canvas.classList.remove("dragging")};
 canvas.addEventListener("wheel",e=>{e.preventDefault();zoom(e.deltaY<0?.09:-.09)},{passive:false});
 canvas.onkeydown=e=>{const directions={ArrowLeft:[-10,0],ArrowRight:[10,0],ArrowUp:[0,10],ArrowDown:[0,-10]};if(directions[e.key]){e.preventDefault();spin(...directions[e.key])}else if(e.key==="+"||e.key==="=")zoom(.12);else if(e.key==="-")zoom(-.12)};
 document.querySelector("#zoomIn").onclick=()=>zoom(.15);document.querySelector("#zoomOut").onclick=()=>zoom(-.15);document.querySelector("#globeReset").onclick=()=>{Object.assign(camera,{lon:-30,lat:25,zoom:1});requestDraw()};
 const ro=new ResizeObserver(()=>{if(!canvas.isConnected){ro.disconnect();return}layout()});ro.observe(stage);layout();
 loadEarth().then(requestDraw).catch(()=>{const el=stage.querySelector("#globeError");if(el)el.hidden=false});
}
