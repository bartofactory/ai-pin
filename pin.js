/* AI pin, forma B "ciottolo" con base tagliata, versione AMOLED: dati unici per 3D, sezioni, tabelle e verifiche.
   Coordinate in mm: x = destra, y = dal fondo esterno (0) verso il vetro, z = verso il basso del pin (l'occhio sta a z negativo).
   Nel disegno di fronte si usa v = -z (verso l'alto). Scheda AMOLED: disegno quotato Waveshare; XIAO e Sense: file STEP Seeed. */
(function(G){
const D=Math.PI/180;
// Sagoma vista di fronte: raggio dal centro dello schermo in funzione dell'angolo (0 = destra, 90 = in alto, verso l'occhio)
const OLD=[24.2,24.4,25.1,26.9,29.6,32.3,33.0,32.4,30.0,27.2,25.3,24.4,24.2,24.2,24.2,24.2,24.2,24.2,24.2,24.2,24.2,24.2,24.2,24.2];
const RCTRL=OLD.map((r,i)=>[i*15,+(20.4+(r-24.2)*1.05).toFixed(2)]); // stessa forma B, stretta sulla scheda Ø 36,5
function rOf(phi){ // phi in gradi, Catmull-Rom periodico
  let a=((phi%360)+360)%360;const n=RCTRL.length,st=15;const i=Math.floor(a/st),t=(a-i*st)/st;
  const p=k=>RCTRL[((i+k)%n+n)%n][1];const p0=p(-1),p1=p(0),p2=p(1),p3=p(2);
  return .5*((2*p1)+(-p0+p2)*t+(2*p0-5*p1+4*p2-p3)*t*t+(-p0+3*p1-3*p2+p3)*t*t*t)}
const FRONT=22.7;   // faccia del vetro
const T={
  H:23.1,           // spessore fuori, dal fondo al bordino sul vetro
  front:FRONT,      // vetro
  wall:1.2,         // pareti
  rb:6,             // raggio del raccordo dietro (sul palmo)
  rf:2.0,           // raggio del raccordo davanti (attorno al vetro)
  hole:16.75,       // apertura davanti: il bordino copre 0,4 mm del vetro Ø 34,3
  cutDeg:20,        // il taglio: in piedi, lo schermo è inclinato di 20° all'indietro rispetto alla verticale
  cutC:13.0,        // distanza del piano di taglio (N·p = c)
  soft:1.4,         // raccordo morbido del taglio
  pcb:FRONT-6.5,    // retro della scheda AMOLED (disegno Waveshare: 6,5 mm dal vetro)
  dish:{phi:128,y:19.6,depth:.9,s:5}, // appoggio per il pollice, in alto a sinistra
};
const th=T.cutDeg*D,N=[0,-Math.sin(th),Math.cos(th)];T.N=N;
function inset(y){if(y<T.rb){const d=T.rb-y;return T.rb-Math.sqrt(Math.max(0,T.rb*T.rb-d*d))}
  if(y>T.H-T.rf){const d=y-(T.H-T.rf);return T.rf-Math.sqrt(Math.max(0,T.rf*T.rf-d*d))}return 0}
function innerR(phi,y){const R=rOf(phi),w=T.wall;
  if(y<w)return -1;
  if(y<T.rb){const ri=T.rb-w,d=T.rb-y;if(d>ri)return -1;return R-T.rb+Math.sqrt(ri*ri-d*d)}
  if(y>T.H-T.rf)return R-T.rf-w+.0; return R-w}
const cutD=(x,y,z)=>N[0]*x+N[1]*y+N[2]*z-T.cutC; // >0 = oltre il taglio
const P=T.pcb; // 16,2
// Posizione dei pezzi della scheda AMOLED (vista da davanti, la scheda è girata con la USB-C verso il basso)
const AMO={usb:{x0:-4.5,x1:4.5,y0:P-3.2,y1:P,z0:13.2,z1:18.9},
  sh:{x0:-7.5,x1:7.5,y0:P-3.5,y1:P,z0:-13.7,z1:-9.6},           // presa SH1.0 12 pin, verso la punta
  bat:{x0:-16.2,x1:-12.4,y0:P-3.5,y1:P,z0:-9.2,z1:-3.8},        // presa MX1.25 batteria
  spk:{x0:-16.2,x1:-12.4,y0:P-3.5,y1:P,z0:2.3,z1:7.7},          // presa MX1.25 altoparlante (non usata)
  pwr:{x:14.6,z:-8.6},boot:{x:16.3,z:-4},                        // tasti sul bordo
  mic:{x:-11.5,z:9},                                             // microfono della scheda: si toglie
  pico:{x0:-3.5,x1:3.5,y0:P-1.0,y1:P,z0:-1,z1:6},
  holes:[[15.87,0],[-10.8,-11.04],[-10.8,11.04]]};
const PARTS=[
 {k:"cassa",dim:"",num:1,n:"Cassa",col:"#8a93a8",src:"stima",g:6,d:"Il ciottolo stampato: sagoma a goccia con la punta in alto a destra, pareti da 1,2 mm, dietro un raccordo largo che riempie il palmo. In basso dietro c'è il taglio piatto per appoggiarlo al tavolo, in alto a sinistra l'incavo per il pollice con l'interruttore della privacy."},
 {k:"lcd",dim:"Ø 34,3 x 6,5 (vetro, pannello, telaio)",num:2,n:"Schermo AMOLED",col:"#4fd1ff",src:"disegno Waveshare",g:5,d:"AMOLED tondo 1,32\" 466x466, driver CO5300, touch CST820. I pixel neri sono spenti: con una UI scura consuma poco. Vetro Ø 34,3 mm.",b:{cyl:17.15,y0:FRONT-5.2,y1:FRONT}},
 {k:"amo",dim:"Ø 36,5 + componenti 3,5",num:3,n:"Scheda ESP32-S3 AMOLED",col:"#2563eb",src:"disegno Waveshare",g:4,d:"Il cervello: ESP32-S3-PICO (8 MB + 8 MB), Wi-Fi e Bluetooth con antenna in ceramica, ricarica della batteria, USB-C, tasti PWR e BOOT, codec audio ES8311 e la presa SH1.0 a 12 pin per tutto il resto. Il suo microfono si toglie (vedi interruttore).",b:{cyl:18.25,y0:P,y1:FRONT-5.2}},
 {k:"xiao",dim:"21 x 17,8 x 1,25 + schermatura 2,7",num:4,n:"XIAO ESP32S3 (modulo sensori)",col:"#34d399",src:"STEP",g:2.5,d:"Fa solo da modulo sensori: fotocamera, microfono e microSD. È alimentato attraverso l'interruttore della privacy e parla con la scheda AMOLED via seriale (2 fili). Sta dietro la scheda AMOLED, sopra la batteria.",b:{x0:-8.89,x1:8.89,y0:13.45,y1:14.7,z0:-9.47,z1:11.48},sub:[{x0:-6.3,x1:6.3,y0:11.45,y1:14.15,z0:-5.83,z1:4.77,c:"#cbd5e1",m:.8},{x0:-4.48,x1:4.46,y0:10.24,y1:14.44,z0:5.71,z1:13.01,c:"#9ca3af",m:.8},{x0:5.12,x1:6.72,y0:12.72,y1:13.35,z0:8.61,z1:11.21,c:"#e5e7eb"},{x0:-2.16,x1:6.45,y0:10.56,y1:13.43,z0:-9.0,z1:-6.05,c:"#111827"}]},
 {k:"sense",dim:"14,7 x 16,8 x 1,25 + connettore 2",num:5,n:"Scheda Sense + microfono",col:"#a78bfa",src:"STEP",g:1.2,d:"Agganciata al XIAO: il microfono del pin, il connettore della fotocamera e lo slot microSD. Il microfono guarda i fori sul lato sinistro.",b:{x0:-8.39,x1:8.39,y0:9.27,y1:10.52,z0:-9.77,z1:4.9},sub:[{x0:-8.08,x1:8.14,y0:7.26,y1:9.28,z0:-8.98,z1:-4.34,c:"#e8dcc0"},{x0:-7.5,x1:-5.5,y0:8.27,y1:9.27,z0:-2.0,z1:0.0,c:"#111"}]},
 {k:"sd",dim:"15 x 11 x 0,7 nello slot",num:6,n:"microSD",col:"#f97316",src:"STEP",g:.4,d:"Dove registra il modulo sensori, nello slot sul retro della Sense.",b:{x0:-6.86,x1:5.23,y0:6.2,y1:7.85,z0:-0.47,z1:14.59},sub:[{x0:-6,x1:5.43,y0:6.66,y1:9.33,z0:-0.7,z1:4.82,c:"#9ca3af",m:.7}]},
 {k:"cam",dim:"8 x 8 x 5,76",num:7,n:"Fotocamera",col:"#f43f5e",src:"STEP",g:.8,d:"Il modulo OV2640 (o OV3660) della Sense, nella punta, con l'obiettivo in avanti dietro un foro da 4 mm.",b:{x0:-4,x1:4,y0:16.6,y1:19.9,z0:-26.5,z1:-18.5},lens:{x:0,z:-22.5,r:3,y0:19.9,y1:FRONT}},
 {k:"flat",dim:"≈ 40 x 9 x 0,15",num:8,n:"Flat della fotocamera",col:"#d97706",src:"stima",g:.2,d:"Il cavo piatto da 40 mm: esce dal connettore della Sense, passa sopra il motorino e sale nella punta."},
 {k:"kill",dim:"8,6 x 3,6 x 3,5 + leva 2",num:9,n:"Interruttore privacy",col:"#e879f9",src:"stima",g:.5,d:"Interruttore a slitta sotto il pollice. Spento, toglie la corrente al modulo sensori: fotocamera, microfono e microSD restano senza alimentazione, qualunque cosa faccia il firmware. La spia verde si spegne con loro."},
 {k:"bat",dim:"30 x 20 x 4",num:10,n:"Batteria LiPo 402030",col:"#f5b84b",src:"stima",g:4.5,d:"Circa 200 mAh. Sul fondo, in verticale, spostata verso la punta. Si collega alla presa MX1.25 della scheda AMOLED.",b:{x0:-10,x1:10,y0:1.4,y1:5.4,z0:-18,z1:12}},
 {k:"mot",dim:"Ø 10 x 2,7",num:11,n:"Motorino",col:"#f472b6",src:"stima",g:1,d:"Motore a moneta 1027, incollato sotto la punta, sopra la batteria: vibra sotto le dita.",b:{cyl:5,cx:0,cz:-21,y0:6,y1:8.7}},
 {k:"drv",dim:"14 x 10 x 1,2 (al massimo)",num:12,n:"DRV2605L",col:"#fb7185",src:"stima",g:.6,d:"Il driver della vibrazione, a destra del XIAO, sopra la batteria. 4 fili sulla presa SH1.0: 3V3, GND, SDA, SCL.",b:{x0:9.5,x1:17.5,y0:5.6,y1:6.8,z0:-5,z1:5}},
 {k:"led",dim:"LED 1,6 x 0,8; lamella 5 x 5",num:13,n:"Spia sensori + otturatore",col:"#22c55e",src:"stima",g:.1,d:"La spia verde accanto all'obiettivo è collegata alla corrente del modulo sensori, non a un pin: se è spenta, mic e fotocamera sono davvero spenti. La lamella copre l'obiettivo.",b:{x0:4.8,x1:6.4,y0:21.9,y1:22.45,z0:-22.9,z1:-22.1}},
 {k:"btn",dim:"cappuccio 6 x 3,5",num:14,n:"Tasto laterale",col:"#22d3ee",src:"stima",g:.2,d:"Un cappuccio stampato nella parete destra che preme il tasto PWR della scheda: tieni premuto per parlare, doppio clic per cambiare conversazione."},
 {k:"usb",dim:"9 x 3,2 sul taglio",num:15,n:"Foro USB-C",col:"#94a3b8",src:"disegno Waveshare",d:"La USB-C della scheda AMOLED esce sul taglio: si carica col pin sdraiato sul dorso o in mano, non mentre sta in piedi."},
 {k:"imu",dim:"chip 2,5 x 3 x 0,86; modulo al massimo 12 x 10 x 1",num:16,n:"IMU LSM6DS3TR-C",col:"#a3e635",src:"stima",g:.5,d:"Accelerometro e giroscopio a 6 assi, a sinistra del XIAO, sopra la batteria. La scheda AMOLED 1,32 non ne ha uno. Stesso I2C del touch (indirizzo 0x6A) e l'uscita INT1 sul GPIO1: si sveglia quando lo prendi in mano.",b:{x0:-17,x1:-9.8,y0:5.6,y1:6.6,z0:-4,z1:6},sub:[{x0:-14.6,x1:-12.1,y0:6.6,y1:7.46,z0:-0.5,z1:2.5,c:"#111827"}]}
];
const byK=Object.fromEntries(PARTS.map(p=>[p.k,p]));
const FLAT=[[-9,8.4],[-13,8.9],[-15.5,9.4],[-17.4,11.5],[-18.3,14],[-18.5,16.6]];
const ANT=null; // antenna in ceramica sulla scheda AMOLED: nessuna antenna esterna
const BTN={a:30.5,y0:13.2,y1:15.8};        // cappuccio sul tasto PWR
const KILL={a:150,y0:6.2,y1:9.8,len:8.6};   // interruttore a slitta sotto il pollice
const MIC={y:8.6,z:[-4.5,-2]};
const LENS={x:0,z:-22.5,r:2},LED={x:5.6,z:-22.5};
const sidePt=(phi,y)=>{const r=rOf(phi)-inset(y);return[r*Math.cos(phi*D),y,-r*Math.sin(phi*D)]};
function cutPt(p){const d=cutD(p[0],p[1],p[2]),s=T.soft;if(d<-s)return p;const m=d>s?d:(d+s)*(d+s)/(4*s);return[p[0]-N[0]*m,p[1]-N[1]*m,p[2]-N[2]*m]}
function extents(){let x0=1e9,x1=-1e9,v0=1e9,v1=-1e9;for(let a=0;a<360;a+=.5){const r=rOf(a);const x=r*Math.cos(a*D),v=r*Math.sin(a*D);x0=Math.min(x0,x);x1=Math.max(x1,x);v0=Math.min(v0,v);v1=Math.max(v1,v)}return{w:x1-x0,h:v1-v0,x0,x1,v0,v1,t:T.H}}
function com(){let m=0,c=[0,0,0];const add=(g,p)=>{m+=g;c=c.map((v,i)=>v+g*p[i])};
  PARTS.forEach(p=>{if(!p.g||!p.b){return}const b=p.b;let q;if(b.cyl)q=[b.cx||0,(b.y0+b.y1)/2,b.cz||0];else q=[(b.x0+b.x1)/2,(b.y0+b.y1)/2,(b.z0+b.z1)/2];add(p.g,q)});
  add(byK.cassa.g,[0,10,-2.5]);add(byK.flat.g,[0,10,-15]);add(byK.kill.g,[-16,8,-9]);add(byK.btn.g,[17,14.5,-9]);
  return{m,p:c.map(v=>v/m)}}
function stand(){const t=[0,N[2],-N[1]];let w0=1e9,w1=-1e9,u0=1e9,u1=-1e9;
  for(let a=180;a<=360;a+=1)for(let y=0;y<=T.H;y+=.25){const p=sidePt(a,y);if(cutD(...p)>T.soft){const w=t[1]*p[1]+t[2]*p[2];w0=Math.min(w0,w);w1=Math.max(w1,w);u0=Math.min(u0,p[0]);u1=Math.max(u1,p[0])}}
  for(let a=0;a<360;a+=2)for(let k=0;k<=1;k+=.05){const R=(rOf(a)-T.rb)*k;const p=[R*Math.cos(a*D),0,-R*Math.sin(a*D)];if(cutD(...p)>T.soft){const w=t[2]*p[2];w0=Math.min(w0,w);w1=Math.max(w1,w);u0=Math.min(u0,p[0]);u1=Math.max(u1,p[0])}}
  const C=com().p,wc=t[1]*C[1]+t[2]*C[2],h=-(N[0]*C[0]+N[1]*C[1]+N[2]*C[2]-T.cutC);
  return{w0,w1,u0,u1,len:w1-w0,wid:u1-u0,wc,h,back:Math.atan2(wc-w0,h)/D,fwd:Math.atan2(w1-wc,h)/D,com:C}}
G.PIN={T,rOf,inset,innerR,cutD,cutPt,sidePt,PARTS,byK,FLAT,ANT,BTN,KILL,MIC,LENS,LED,AMO,extents,com,stand,D};
})(typeof window!=="undefined"?window:globalThis);
