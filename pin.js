/* AI pin, forma B "ciottolo" con base tagliata: dati unici per 3D, sezioni, tabelle e verifiche.
   Coordinate in mm: x = destra, y = dal fondo esterno (0) verso il vetro, z = verso il basso del pin (l'occhio sta a z negativo).
   Nel disegno di fronte si usa v = -z (verso l'alto). Le parti del XIAO e della Sense sono le quote del file STEP Seeed. */
(function(G){
const D=Math.PI/180;
// Sagoma vista di fronte: raggio dal centro dello schermo in funzione dell'angolo (0 = destra, 90 = in alto, verso l'occhio)
const RCTRL=[[0,24.2],[15,24.4],[30,25.1],[45,26.9],[60,29.6],[75,32.3],[90,33.0],[105,32.4],[120,30.0],[135,27.2],[150,25.3],[165,24.4],[180,24.2],[195,24.2],[210,24.2],[225,24.2],[240,24.2],[255,24.2],[270,24.2],[285,24.2],[300,24.2],[315,24.2],[330,24.2],[345,24.2]];
function rOf(phi){ // phi in gradi, Catmull-Rom periodico
  let a=((phi%360)+360)%360;const n=RCTRL.length,st=15;const i=Math.floor(a/st),t=(a-i*st)/st;
  const p=k=>RCTRL[((i+k)%n+n)%n][1];const p0=p(-1),p1=p(0),p2=p(1),p3=p(2);
  return .5*((2*p1)+(-p0+p2)*t+(2*p0-5*p1+4*p2-p3)*t*t+(-p0+3*p1-3*p2+p3)*t*t*t)}
const T={
  H:21.65,          // spessore fuori, dal fondo al bordino sul vetro
  front:21.25,      // vetro
  wall:1.2,         // pareti
  rb:7,             // raggio del raccordo dietro (sul palmo)
  rf:2.0,           // raggio del raccordo davanti (attorno al vetro)
  hole:21.1,        // apertura davanti: il bordino copre 0,4 mm del vetro Ø 43
  cutDeg:20,        // il taglio: in piedi, lo schermo è inclinato di 20° all'indietro rispetto alla verticale
  cutC:15.6,        // distanza del piano di taglio (N·p = c)
  soft:1.4,         // raccordo morbido del taglio
  dish:{phi:128,y:19.2,depth:.9,s:5.5} // appoggio per il pollice, in alto a sinistra
};
const th=T.cutDeg*D,N=[0,-Math.sin(th),Math.cos(th)];T.N=N;
// raccordi: di quanto rientra la superficie esterna a una certa altezza y
function inset(y){if(y<T.rb){const d=T.rb-y;return T.rb-Math.sqrt(Math.max(0,T.rb*T.rb-d*d))}
  if(y>T.H-T.rf){const d=y-(T.H-T.rf);return T.rf-Math.sqrt(Math.max(0,T.rf*T.rf-d*d))}return 0}
// superficie interna: raggio utile a quota y (pareti da 1,2 mm, raccordi concentrici)
function innerR(phi,y){const R=rOf(phi),w=T.wall;
  if(y<w)return -1;
  if(y<T.rb){const ri=T.rb-w,d=T.rb-y;if(d>ri)return -1;return R-T.rb+Math.sqrt(ri*ri-d*d)}
  if(y>T.H-T.rf)return R-T.rf-w+.0; return R-w}
const cutD=(x,y,z)=>N[0]*x+N[1]*y+N[2]*z-T.cutC; // >0 = oltre il taglio
// I pezzi (b = scatola o cilindro in mm). src: STEP = modello 3D Seeed, datasheet, stima.
const PARTS=[
 {k:"cassa",dim:"48 x 57 x 22",num:1,n:"Cassa",col:"#8a93a8",src:"stima",g:7,d:"Il ciottolo stampato: sagoma a goccia con la punta in alto a destra, pareti da 1,2 mm, dietro un raccordo largo (r 7 mm) che riempie il palmo. In basso dietro c'è il taglio piatto per appoggiarlo al tavolo. In alto a sinistra l'incavo per il pollice."},
 {k:"lcd",dim:"Ø 43 x 3,05",num:2,n:"Schermo + touch",col:"#4fd1ff",src:"datasheet",g:5,d:"LCD tondo GC9A01 240x240 con touch CHSC6X. È lui che decide la larghezza del pin.",b:{cyl:21.5,y0:18.2,y1:21.25}},
 {k:"rd",dim:"Ø 39 x 1 + componenti 1,6",num:3,n:"Scheda del display",col:"#2563eb",src:"stima",g:3,d:"La scheda del Round Display: ricarica della batteria, presa JST, interruttori, orologio. I componenti sul retro sono alti circa 1,6 mm (stima).",b:{cyl:19.5,y0:17.2,y1:18.2},sub:[{x0:-15,x1:-9.5,y0:15.6,y1:17.2,z0:-6,z1:6},{x0:-13,x1:-8,y0:14.2,y1:17.2,z0:11,z1:15}]},
 {k:"xiao",dim:"21 x 17,8 x 1,25 + schermatura 2,7 + USB-C",num:4,n:"XIAO ESP32S3",col:"#34d399",src:"STEP",g:2.5,d:"Il cervello: Wi-Fi, Bluetooth, USB-C. Il lato piatto è saldato verso lo schermo, i componenti guardano il fondo. USB-C verso il basso, dove c'è il taglio.",b:{x0:-8.89,x1:8.89,y0:13.45,y1:14.7,z0:-10.47,z1:10.48},sub:[{x0:-6.3,x1:6.3,y0:11.45,y1:14.15,z0:-6.83,z1:3.77,c:"#cbd5e1",m:.8},{x0:-4.48,x1:4.46,y0:10.24,y1:14.44,z0:4.71,z1:12.01,c:"#9ca3af",m:.8},{x0:5.12,x1:6.72,y0:12.72,y1:13.35,z0:7.61,z1:10.21,c:"#e5e7eb"},{x0:-2.16,x1:6.45,y0:10.56,y1:13.43,z0:-10,z1:-7.05,c:"#111827"}]},
 {k:"sense",dim:"14,7 x 16,8 x 1,25 + connettore 2",num:5,n:"Scheda Sense + microfono",col:"#a78bfa",src:"STEP",g:1.2,d:"Agganciata al XIAO: microfono digitale, connettore della fotocamera (24 pin) e slot microSD. Il microfono guarda i fori sul lato sinistro.",b:{x0:-8.39,x1:8.39,y0:9.27,y1:10.52,z0:-10.77,z1:3.9},sub:[{x0:-8.08,x1:8.14,y0:7.26,y1:9.28,z0:-9.98,z1:-5.34,c:"#e8dcc0"},{x0:-7.5,x1:-5.5,y0:8.27,y1:9.27,z0:-3,z1:-1,c:"#111"}]},
 {k:"sd",dim:"15 x 11 x 0,7 nello slot",num:6,n:"microSD",col:"#f97316",src:"STEP",g:.4,d:"La memoria dove registra, nello slot sul retro della Sense.",b:{x0:-6.86,x1:5.23,y0:6.2,y1:7.85,z0:-1.47,z1:13.59},sub:[{x0:-6,x1:5.43,y0:6.66,y1:9.33,z0:-1.7,z1:3.82,c:"#9ca3af",m:.7}]},
 {k:"cam",dim:"8 x 8 x 5,76",num:7,n:"Fotocamera",col:"#f43f5e",src:"STEP",g:.8,d:"Il modulo OV3660 (o OV2640), con le misure del file Seeed. Sta nella punta, con l'obiettivo in avanti dietro un foro da 4 mm.",b:{x0:-4,x1:4,y0:15.49,y1:18.8,z0:-31,z1:-23},lens:{x:0,z:-27,r:3,y0:18.8,y1:21.25}},
 {k:"flat",dim:"≈ 40 x 9 x 0,15",num:8,n:"Flat della fotocamera",col:"#d97706",src:"stima",g:.2,d:"Il cavo piatto da 40 mm: esce dal connettore, fa una U, passa dietro la Sense e sale nella punta."},
 {k:"ant",dim:"≈ 30 x 8 x 0,2",num:9,n:"Antenna",col:"#fbbf24",src:"stima",g:.3,d:"Antenna piatta 2,4 GHz sulla presa U.FL, incollata curva sulla parete in alto a destra, lontana da batteria e motorino."},
 {k:"bat",dim:"30 x 20 x 4",num:10,n:"Batteria LiPo 402030",col:"#f5b84b",src:"stima",g:4.5,d:"Circa 200 mAh. Sul fondo, sotto tutto, al centro del palmo. Si collega alla presa JST del display.",b:{x0:-15,x1:15,y0:1.4,y1:5.4,z0:-10,z1:10}},
 {k:"mot",dim:"Ø 10 x 2,7",num:11,n:"Motorino",col:"#f472b6",src:"stima",g:1,d:"Motore a moneta 1027, incollato sul fondo sotto la punta: vibra sotto le dita, vicino all'appoggio del pollice.",b:{cyl:5,cx:0,cz:-16.5,y0:1.2,y1:3.9}},
 {k:"drv",dim:"14 x 10 x 1,2 (al massimo)",num:12,n:"DRV2605L",col:"#fb7185",src:"stima",g:.6,d:"Il driver della vibrazione, nello spicchio libero a destra del XIAO, sopra la batteria. 4 fili: 3V3, GND, D4, D5.",b:{x0:9,x1:19,y0:5.6,y1:6.8,z0:-7,z1:7}},
 {k:"led",dim:"LED 1,6 x 0,8; lamella 5 x 5",num:13,n:"LED rec + otturatore",col:"#ef4444",src:"stima",g:.1,d:"Il LED rosso accanto all'obiettivo e la lamella che lo copre.",b:{x0:4.8,x1:6.4,y0:20.45,y1:21.0,z0:-27.4,z1:-26.6}},
 {k:"btn",dim:"6 x 3,5 x 3,5",num:14,n:"Tasto laterale",col:"#22d3ee",src:"stima",g:.2,d:"Microswitch sul fianco destro, un po' in basso, sotto l'indice. In parallelo al tasto BOOT del XIAO."},
 {k:"usb",dim:"9,5 x 3,4 sul taglio",num:15,n:"Foro USB-C",col:"#94a3b8",src:"STEP",d:"La presa USB-C esce sul taglio: si carica col pin sdraiato sul dorso o in mano, non mentre sta in piedi."},
 {k:"imu",dim:"chip 2,5 x 3 x 0,86; modulo al massimo 13 x 10 x 1",num:16,n:"IMU LSM6DS3TR-C",col:"#a3e635",src:"stima",g:.5,d:"Accelerometro e giroscopio a 6 assi, nello spicchio libero a sinistra del XIAO, sopra la batteria. Capisce quando lo prendi in mano e da che parte è il basso, così la UI resta dritta. Stesso I2C (D4, D5), indirizzo 0x6A.",b:{x0:-18.5,x1:-8.5,y0:5.6,y1:6.6,z0:-6.5,z1:6.5},sub:[{x0:-14.75,x1:-12.25,y0:6.6,y1:7.46,z0:-1.5,z1:1.5,c:"#111827"}]}
];
const byK=Object.fromEntries(PARTS.map(p=>[p.k,p]));
const FLAT=[[-5.3,8.3],[-2.6,8.3],[-1.8,7.4],[-2.6,5.9],[-24.6,5.9],[-25.4,6.6],[-25.4,15.2],[-24.6,15.49]];
const ANT={a0:6,a1:70,y0:9,y1:17,gap:.3};   // arco sulla parete interna in alto a destra
const BTN={a:-20,y0:10.5,y1:14};
const MIC={y:8.6,z:[-4.5,-2]};
const LENS={x:0,z:-27,r:2},LED={x:5.6,z:-27};
// punto della superficie esterna (senza taglio) a angolo phi e quota y sul fianco
const sidePt=(phi,y)=>{const r=rOf(phi)-inset(y);return[r*Math.cos(phi*D),y,-r*Math.sin(phi*D)]};
// taglio morbido: sposta i punti oltre il piano sul piano, con un raccordo di "soft" mm
function cutPt(p){const d=cutD(p[0],p[1],p[2]),s=T.soft;if(d<-s)return p;const m=d>s?d:(d+s)*(d+s)/(4*s);return[p[0]-N[0]*m,p[1]-N[1]*m,p[2]-N[2]*m]}
// misure esterne
function extents(){let x0=1e9,x1=-1e9,v0=1e9,v1=-1e9;for(let a=0;a<360;a+=.5){const r=rOf(a);const x=r*Math.cos(a*D),v=r*Math.sin(a*D);x0=Math.min(x0,x);x1=Math.max(x1,x);v0=Math.min(v0,v);v1=Math.max(v1,v)}return{w:x1-x0,h:v1-v0,x0,x1,v0,v1,t:T.H}}
// baricentro stimato (masse in grammi, stime)
function com(){let m=0,c=[0,0,0];const add=(g,p)=>{m+=g;c=c.map((v,i)=>v+g*p[i])};
  PARTS.forEach(p=>{if(!p.g||!p.b){return}const b=p.b;let q;if(b.cyl)q=[b.cx||0,(b.y0+b.y1)/2,b.cz||0];else q=[(b.x0+b.x1)/2,(b.y0+b.y1)/2,(b.z0+b.z1)/2];add(p.g,q)});
  add(byK.cassa.g,[0,9.5,-2.5]);add(byK.flat.g,[0,7,-15]);add(byK.ant.g,[13,13,-15]);add(byK.btn.g,[22,12,8]);
  return{m,p:c.map(v=>v/m)}}
// appoggio sul tavolo: impronta sul piano del taglio e margine contro il ribaltamento
function stand(){const t=[0,N[2],-N[1]];let w0=1e9,w1=-1e9,u0=1e9,u1=-1e9;
  for(let a=180;a<=360;a+=1)for(let y=0;y<=T.H;y+=.25){const p=sidePt(a,y);if(cutD(...p)>T.soft){const w=t[1]*p[1]+t[2]*p[2];w0=Math.min(w0,w);w1=Math.max(w1,w);u0=Math.min(u0,p[0]);u1=Math.max(u1,p[0])}}
  for(let a=0;a<360;a+=2)for(let k=0;k<=1;k+=.05){const R=(rOf(a)-T.rb)*k;const p=[R*Math.cos(a*D),0,-R*Math.sin(a*D)];if(cutD(...p)>T.soft){const w=t[2]*p[2];w0=Math.min(w0,w);w1=Math.max(w1,w);u0=Math.min(u0,p[0]);u1=Math.max(u1,p[0])}}
  const C=com().p,wc=t[1]*C[1]+t[2]*C[2],h=-(N[0]*C[0]+N[1]*C[1]+N[2]*C[2]-T.cutC);
  return{w0,w1,u0,u1,len:w1-w0,wid:u1-u0,wc,h,back:Math.atan2(wc-w0,h)/D,fwd:Math.atan2(w1-wc,h)/D,com:C}}
G.PIN={T,rOf,inset,innerR,cutD,cutPt,sidePt,PARTS,byK,FLAT,ANT,BTN,MIC,LENS,LED,extents,com,stand,D};
})(typeof window!=="undefined"?window:globalThis);
