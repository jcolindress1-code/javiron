// ===== Animaciones de JAVIRON (personaje de Javier en vista lateral) =====
var AN=(()=>{
const SK='#d9a273',SK2='#b9824f',CL='#141416',CL2='#2c2d31',HAIR='#111',MET='#8b919a',PAD='#3a3f47',PL='#2b2f35',ACC='#ff5a1f';
const L={ua:22,fa:20,th:26,sh:26,to:40};
const rad=a=>a*Math.PI/180;
const dirv=a=>[Math.sin(rad(a)),Math.cos(rad(a))];
const add=(p,v,k)=>[p[0]+v[0]*k,p[1]+v[1]*k];
const f1=n=>n.toFixed(1);
function ik(S,H,l1,l2,m){let dx=H[0]-S[0],dy=H[1]-S[1],d=Math.hypot(dx,dy)||0.01;const r=l1+l2-0.05;let E=H;if(d>r){E=[S[0]+dx/d*r,S[1]+dy/d*r];d=r}d=Math.max(d,Math.abs(l1-l2)+0.5);
 const b=Math.atan2(dy,dx),a=Math.acos(Math.min(1,Math.max(-1,(l1*l1+d*d-l2*l2)/(2*l1*d))));
 const c1=[S[0]+l1*Math.cos(b+a),S[1]+l1*Math.sin(b+a)],c2=[S[0]+l1*Math.cos(b-a),S[1]+l1*Math.sin(b-a)];
 const k=m==='d'?(c1[1]>c2[1]):m==='u'?(c1[1]<c2[1]):m==='f'?(c1[0]>c2[0]):(c1[0]<c2[0]);
 const J=k?c1:c2;const v=[E[0]-J[0],E[1]-J[1]],n=Math.hypot(...v)||1;return[J,[J[0]+v[0]/n*l2,J[1]+v[1]/n*l2]]}
const ln=(a,b,c,w)=>`<line x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(b[0])}" y2="${f1(b[1])}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const ci=(p,r,c)=>`<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="${r}" fill="${c}"/>`;
const rc=(x,y,w,h,c,r=2)=>`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${r}" fill="${c}"/>`;
const plate=p=>ci(p,10,PL)+`<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="10" fill="none" stroke="${ACC}" stroke-width="1.5"/>`+ci(p,2,MET);
const dumb=(p,vert)=>vert?rc(p[0]-2.5,p[1]-9,5,18,PL,2.5):rc(p[0]-7,p[1]-4,14,8,PL,3);
const grip=p=>rc(p[0]-4,p[1]-2,8,4,MET,2);
function shoe(an,kn,mode){let d;if(mode==='tip'){d=[9,141-an[1]];}else{const s=[an[0]-kn[0],an[1]-kn[1]];const a=[s[1],-s[0]],b=[-s[1],s[0]];d=mode==='u'?(a[1]<b[1]?a:b):(a[0]>b[0]?a:b)}
 const n=Math.hypot(...d)||1,e=[an[0]+d[0]/n*10,an[1]+d[1]/n*10];return ln(an,e,'#9aa0a8',8.5)+ln(an,e,'#fff',6.5)}
function head(sh,T,face){const u=dirv(T),fw=face<0?[u[1],-u[0]]:[-u[1],u[0]];const c=add(sh,u,12);
 const lp=(x,y)=>[c[0]+fw[0]*x+u[0]*(-y)*-1,c[1]+fw[1]*x+u[1]*(-y)*-1];
 const P=(x,y)=>[c[0]+fw[0]*x-u[0]*y,c[1]+fw[1]*x-u[1]*y];
 let h=ln(sh,add(sh,u,6),SK,5)+ci(c,8,SK);
 [[-5,-5],[-1,-7],[3,-7],[-7,-1],[-7,3],[6,-5],[-3,-9],[1,-10],[-6,-7],[5,-9]].forEach(([x,y])=>{h+=ci(P(x,-y),3.6,HAIR)});
 h+=ci(P(5,0),1.1,'#222')+ln(P(3.6,-2.3),P(6.6,-2.1),'#222',1);return h}
function pose(o){const sh=add(o.h,dirv(o.T),L.to);const[el,hd]=ik(sh,o.hd,L.ua,L.fa,o.eb);const[kn,an]=ik(o.h,o.ft,L.th,L.sh,o.kb);return{hip:o.h,sh,el,hd,kn,an,T:o.T,face:o.face||1,fd:o.fd||'f'}}
function body(P,far){const off=[-3,-2],o=p=>[p[0]+off[0],p[1]+off[1]];let s='';
 if(far!==false){s+=ln(o(P.hip),o(P.kn),CL2,9)+ln(o(P.kn),o(P.an),CL2,8)+shoe(o(P.an),o(P.kn),P.fd);s+=ln(o(P.sh),o(P.el),SK2,6.5)+ln(o(P.el),o(P.hd),SK2,5.5)}
 s+=ln(P.hip,P.sh,CL,16);s+=ln(P.hip,P.kn,CL,9.5)+ln(P.kn,P.an,CL,8.5)+shoe(P.an,P.kn,P.fd);
 s+=head(P.sh,P.T,P.face);s+=ln(P.sh,P.el,SK,6.5)+ln(P.el,P.hd,SK,5.5)+ci(P.hd,3.2,SK);return s}
// ---- vista de frente (para aductores, abductores y elevaciones laterales)
function frontHead(c){let h=ci(c,8,SK);[[-6,-4],[-3,-7],[1,-8],[5,-6],[7,-2],[-7,0],[7,2],[0,-10],[-4,-9],[4,-9]].forEach(([x,y])=>{h+=ci([c[0]+x,c[1]+y],3.5,HAIR)});return h+ci([c[0]-3,c[1]+1],1,'#222')+ci([c[0]+3,c[1]+1],1,'#222')}
function frontSeat(sp,inner){let s=rc(84,62,32,50,PAD,4)+rc(80,108,40,7,PAD,3)+rc(97,115,6,25,MET,2);
 const kl=[100-sp,120],kr=[100+sp,120];
 [[kl,-1],[kr,1]].forEach(([k,sg])=>{s+=ln([100+sg*5,110],k,CL,10)+ln(k,[k[0]+sg*1,138],CL,8.5)+ln([k[0]+sg*1-4,140],[k[0]+sg*1+4,140],'#fff',6)});
 [[kl,-1],[kr,1]].forEach(([k,sg])=>{const x=inner?k[0]-sg*8:k[0]+sg*8;s+=rc(x-3,k[1]-9,6,18,PL,3)});
 s+=ln([100,108],[100,74],CL,22)+ln([89,76],[84,106],SK,6)+ln([111,76],[116,106],SK,6)+grip([84,108])+grip([116,108])+ln([100,72],[100,66],SK,5)+frontHead([100,58]);return s}
function frontStand(a){let s=ln([95,88],[94,140],CL,9.5)+ln([105,88],[106,140],CL,9.5)+ln([88,140],[96,140],'#fff',6)+ln([104,140],[112,140],'#fff',6);
 s+=ln([100,90],[100,52],CL,22);const d=dirv(a);const L=[89-d[0]*40,52+d[1]*40],R=[111+d[0]*40,52+d[1]*40];
 s+=ln([89,52],L,SK,6)+ln([111,52],R,SK,6)+dumb(L,true)+dumb(R,true)+ln([100,48],[100,42],SK,5)+frontHead([100,34]);return s}
// ---- utilería
const P0=`<rect x="0" y="140" width="200" height="12" fill="#ddd8cf"/>`;
const seat=()=>rc(86,116,30,6,PAD,3)+rc(97,122,6,18,MET,2);
const back=(x)=>rc(x-4,72,8,46,PAD,4);
function incline(h,T){const u=dirv(T);const b0=[h[0]-6,h[1]+6],b1=add(b0,u,50);return ln(b0,b1,PAD,9)+rc(h[0]-10,h[1]+4,32,6,PAD,3)+ln([h[0]+4,h[1]+10],[h[0]+4,140],MET,4)+ln([b1[0]+4,b1[1]+4],[b1[0]+12,140],MET,3)}
const flat=(x0,x1,y)=>rc(x0,y,x1-x0,7,PAD,3)+ln([x0+8,y+7],[x0+8,140],MET,4)+ln([x1-8,y+7],[x1-8,140],MET,4);
const cable=(top,hd)=>rc(top[0]-6,top[1]-6,12,12,MET,6)+ln(top,hd,'#555',1.4);
// ---- ejercicios: A = inicio, B = final (cadera h, tronco T, mano hd, pie ft)
const SIT={h:[100,114],T:180,ft:[128,140],kb:'u'};
const STAND={h:[100,88],T:180,ft:[101,140],kb:'f'};
const E={
 pressInc:{A:{h:[100,114],T:215,ft:[128,140],kb:'u',hd:[84,80],eb:'d'},B:{h:[100,114],T:215,ft:[128,140],kb:'u',hd:[97,42],eb:'d'},bk:()=>incline([100,114],215),fr:P=>plate(P.hd)},
 pressPlano:{A:{h:[110,104],T:270,ft:[136,140],kb:'u',hd:[75,96],eb:'d'},B:{h:[110,104],T:270,ft:[136,140],kb:'u',hd:[72,62],eb:'d'},bk:()=>flat(48,118,108),fr:P=>dumb(P.hd)},
 peck:{A:{...SIT,hd:[78,58],eb:'d'},B:{...SIT,hd:[122,58],eb:'d'},bk:()=>seat()+back(92),fr:P=>rc(P.hd[0]-3,P.hd[1]-10,6,20,PL,3)},
 fondos:{A:{...SIT,hd:[88,96],eb:'b'},B:{...SIT,hd:[103,115],eb:'b'},bk:()=>seat()+back(92),fr:P=>grip(P.hd)},
 pushdown:{A:{...STAND,T:172,hd:[117,60],eb:'d'},B:{...STAND,T:172,hd:[108,90],eb:'d'},bk:()=>'',fr:P=>cable([128,10],P.hd)+grip(P.hd)},
 jalon:{A:{...SIT,T:190,hd:[100,33],eb:'b'},B:{...SIT,T:190,hd:[101,72],eb:'d'},bk:()=>seat()+rc(108,98,22,6,PAD,3),fr:P=>cable([101,6],P.hd)+rc(P.hd[0]-3,P.hd[1]-3,6,6,MET,3)},
 dominada:{A:{h:[100,98],T:180,ft:[74,124],kb:'d',hd:[104,15],eb:'f'},B:{h:[100,76],T:180,ft:[74,102],kb:'d',hd:[104,15],eb:'f'},bk:()=>ln([80,15],[126,15],MET,4)+ln([128,15],[128,140],MET,4),fr:P=>rc(P.kn[0]-14,P.kn[1]+3,30,6,PAD,3)},
 remo:{A:{...SIT,T:168,hd:[138,86],eb:'d'},B:{...SIT,T:186,hd:[110,92],eb:'b'},bk:()=>seat(),fr:P=>cable([156,88],P.hd)+grip(P.hd)},
 remoCerr:{A:{...SIT,T:160,hd:[140,98],eb:'d'},B:{...SIT,T:186,hd:[108,98],eb:'b'},bk:()=>seat(),fr:P=>cable([158,100],P.hd)+grip(P.hd)},
 predicador:{A:{...SIT,T:172,hd:[134,103],eb:'d'},B:{...SIT,T:172,hd:[114,76],eb:'d'},bk:()=>seat(),fr:P=>ln([110,86],[132,108],PAD,8)+ln([126,108],[126,140],MET,4)+dumb(P.hd,true)},
 martillo:{A:{...STAND,hd:[102,90],eb:'b'},B:{...STAND,hd:[112,58],eb:'d'},bk:()=>'',fr:P=>dumb(P.hd,true)},
 prensa:{A:{h:[96,112],T:235,ft:[116,76],kb:'u',fd:'u',hd:[104,114],eb:'d'},B:{h:[96,112],T:235,ft:[131,72],kb:'u',fd:'u',hd:[104,114],eb:'d'},bk:()=>{const u=dirv(235);const b0=[90,118];return ln(b0,add(b0,u,48),PAD,9)+rc(84,116,30,6,PAD,3)+ln([100,122],[100,140],MET,4)+ln([110,96],[170,40],MET,3)},fr:P=>{const s=[P.an[0]-P.kn[0],P.an[1]-P.kn[1]],n=Math.hypot(...s);const c=[P.an[0]+s[0]/n*5,P.an[1]+s[1]/n*5],q=[-s[1]/n,s[0]/n];return ln(add(c,q,14),add(c,q,-14),PL,5)}},
 prensaAlta:{A:{h:[96,112],T:235,ft:[110,70],kb:'u',fd:'u',hd:[104,114],eb:'d'},B:{h:[96,112],T:235,ft:[124,62],kb:'u',fd:'u',hd:[104,114],eb:'d'}},
 sentadilla:{A:{h:[100,88],T:178,ft:[102,140],kb:'f',hd:[110,60],eb:'d'},B:{h:[86,114],T:142,ft:[102,140],kb:'f',hd:[122,88],eb:'d'},bk:()=>'',fr:P=>dumb(P.hd,true)},
 extCuad:{A:{h:[100,110],T:190,ft:[126,136],kb:'u',hd:[96,116],eb:'d'},B:{h:[100,110],T:190,ft:[151,106],kb:'u',hd:[96,116],eb:'d'},bk:()=>rc(84,112,36,6,PAD,3)+rc(80,68,8,48,PAD,4)+rc(97,118,6,22,MET,2),fr:P=>ci([P.an[0]+1,P.an[1]-5],5,PL)},
 pantorrilla:{A:{h:[100,88],T:180,ft:[100,138],kb:'f',hd:[116,72],eb:'d'},B:{h:[100,80],T:180,ft:[100,130],kb:'f',hd:[116,64],eb:'d',fd:'tip'},bk:()=>ln([122,40],[122,140],MET,4),fr:P=>grip(P.hd)},
 militar:{A:{...SIT,hd:[105,66],eb:'d'},B:{...SIT,hd:[102,30],eb:'d'},bk:()=>seat()+back(92),fr:P=>dumb(P.hd)},
 peckInv:{A:{...SIT,T:172,hd:[128,70],eb:'d'},B:{...SIT,T:172,hd:[80,70],eb:'d'},bk:()=>seat()+rc(116,64,8,40,PAD,4),fr:P=>rc(P.hd[0]-3,P.hd[1]-8,6,16,PL,3)},
 curlInc:{A:{h:[102,114],T:220,ft:[128,140],kb:'u',hd:[77,124],eb:'b'},B:{h:[102,114],T:220,ft:[128,140],kb:'u',hd:[91,91],eb:'d'},bk:()=>incline([102,114],220),fr:P=>dumb(P.hd,true)},
 femoral:{A:{h:[100,98],T:270,ft:[152,98],kb:'d',hd:[62,110],eb:'d',face:-1},B:{h:[100,98],T:270,ft:[113,76],kb:'f',hd:[62,110],eb:'d',face:-1},bk:()=>flat(52,130,104),fr:P=>ci([P.an[0]+2,P.an[1]-6],5,PL)},
 rumano:{A:{h:[100,88],T:180,ft:[102,140],kb:'f',hd:[102,90],eb:'b'},B:{h:[91,88],T:108,ft:[102,140],kb:'f',hd:[130,118],eb:'b'},bk:()=>'',fr:P=>dumb(P.hd)},
 hipThrust:{A:{h:[102,122],T:235,ft:[128,140],kb:'u',hd:[102,114],eb:'d'},B:{h:[106,100],T:270,ft:[128,140],kb:'u',hd:[106,92],eb:'d'},bk:()=>rc(40,103,32,8,PAD,3)+rc(52,111,8,29,MET,2),fr:P=>plate([P.hip[0],P.hip[1]-10])},
};
E.prensaAlta.bk=E.prensa.bk;E.prensaAlta.fr=E.prensa.fr;
const FR={aductor:p=>frontSeat(34-26*p,true),abductor:p=>frontSeat(8+26*p,false),laterales:p=>frontStand(12+74*p)};
const RULES=[['inverso','peckInv'],['curl femoral','femoral'],['curl inclinado','curlInc'],['predicador','predicador'],['martillo','martillo'],['press militar','militar'],['elevacion','laterales'],['press inclinado','pressInc'],['press plano','pressPlano'],['press de banca','pressPlano'],['peck deck','peck'],['apertura','peck'],['fondos','fondos'],['tricep','pushdown'],['jalon','jalon'],['dominada','dominada'],['agarre cerrado','remoCerr'],['remo','remo'],['pies altos','prensaAlta'],['prensa','prensa'],['sentadilla','sentadilla'],['cuadricep','extCuad'],['aductor','aductor'],['abductor','abductor'],['pantorrilla','pantorrilla'],['peso muerto','rumano'],['hip thrust','hipThrust'],['curl','martillo']];
const nm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function key(name){const s=nm(name);for(const[k,v]of RULES)if(s.includes(k))return v;return null}
function lerp(a,b,p){if(typeof a==='number')return a+(b-a)*p;if(Array.isArray(a))return a.map((x,i)=>lerp(x,b[i],p));return p<.5?a:b}
function mix(A,B,p){const o={};for(const k of new Set([...Object.keys(A),...Object.keys(B)]))o[k]=lerp(A[k]??B[k],B[k]??A[k],p);return o}
function frame(k,p){let s=P0;if(FR[k])return s+FR[k](p);const e=E[k];if(!e)return s;const P=pose(mix(e.A,e.B,p));return s+(e.bk?e.bk(P):'')+body(P)+(e.fr?e.fr(P):'')}
return{key,frame};
})();
