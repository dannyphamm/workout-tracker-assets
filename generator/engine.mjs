// Turns pose data into drawings. Body parts are fixed shapes that are only moved, turned and
// (when they point toward the viewer) shortened, so a drawing is a list of shapes plus a track per part.
export const INK='#17181b',TEAL='#06a3ba',TEAL2='#04788a',BAR='#7a818a',RACK='#3f669c',HOT='#ff4a3d',PAD='#4a5563',BAND='#8b5cf6',ROPE='#b98b52';
// 'a' = body, 'b' = far-side body: themed by whoever draws it
const D=180/Math.PI,cos=a=>Math.cos(a/D),sin=a=>Math.sin(a/D);
export const n1=n=>{const v=Math.round(n*10)/10;return v===0?0:v};
export const mix=(a,b,t)=>a+(b-a)*t, polar=(p,l,a)=>[p[0]+l*cos(a),p[1]+l*sin(a)];
const LEN={ua:25,fa:24,th:38,sh:38,to:46};
const ik=(a,b,l1,l2,s)=>{const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.max(Math.min(Math.hypot(dx,dy),l1+l2-.01),Math.abs(l1-l2)+.01),u=Math.atan2(dy,dx),k=Math.acos(Math.max(-1,Math.min(1,(l1*l1+d*d-l2*l2)/(2*l1*d))));return[a[0]+l1*Math.cos(u+s*k),a[1]+l1*Math.sin(u+s*k)]};
const seg=(a,b,l)=>{const d=Math.hypot(b[0]-a[0],b[1]-a[1]);return[a[0],a[1],Math.atan2(b[1]-a[1],b[0]-a[0])*D,l?Math.max(.42,Math.min(1.06,d/l)):1]};
// ---------- shapes ----------
const smooth=p=>{const n=p.length;let d=`M${n1(p[0][0])} ${n1(p[0][1])}`;for(let i=0;i<n;i++){const[a,b,c,e]=[p[(i+n-1)%n],p[i],p[(i+1)%n],p[(i+2)%n]];d+=`C${n1(b[0]+(c[0]-a[0])/6)} ${n1(b[1]+(c[1]-a[1])/6)} ${n1(c[0]-(e[0]-b[0])/6)} ${n1(c[1]-(e[1]-b[1])/6)} ${n1(c[0])} ${n1(c[1])}`}return d+'Z'};
const PR={ua:[[0,6.8,6.8],[9,6.5,6.3],[25,4.8,4.8]],fa:[[0,4.8,4.8],[7,5.4,5],[24,3.2,3.2]],
 th:[[0,10,11.5],[13,10.6,10.4],[29,7.6,7.4],[38,6.2,6]],sh:[[0,6,6],[11,5.4,8.2],[24,4.4,5.8],[38,3.7,3.7]],
 to:[[0,10,9],[14,8,8.2],[32,9.6,10.6],[43,8,8.4]],
 toF:[[-3,13,13],[13,11.5,11.5],[33,15.2,15.2],[43,15.8,15.8],[48,8.5,8.5]],thF:[[0,8.6,8.6],[13,9,9],[29,7,7],[38,5.8,5.8]],shF:[[0,5.6,5.6],[11,7,7],[24,5,5],[38,3.7,3.7]]};
const at=(p,x,i)=>{if(x<=p[0][0])return p[0][i];for(let k=1;k<p.length;k++)if(x<=p[k][0]){const f=(x-p[k-1][0])/(p[k][0]-p[k-1][0]);return mix(p[k-1][i],p[k][i],f*f*(3-2*f))}return p.at(-1)[i]};
const limb=(p,g=0,x0=p[0][0],x1=p.at(-1)[0])=>{const xs=[x0,...p.map(q=>q[0]).filter(x=>x>x0+3&&x<x1-3),x1],s=[[x0-at(p,x0,1)*(x0==p[0][0]?.75:.1),0]];xs.forEach(x=>s.push([x,-at(p,x,1)-g]));s.push([x1+at(p,x1,1)*(x1==p.at(-1)[0]?.75:.1),0]);xs.reverse().forEach(x=>s.push([x,at(p,x,2)+g]));return smooth(s)};
const patch=(p,x0,x1,side,depth=.15)=>{const i=side<0?1:2,o=[];for(let k=0;k<=4;k++){const x=mix(x0,x1,k/4);o.push([x,side*(at(p,x,i)-.4)*(k%4?1:.82)])}for(let k=3;k>0;k--){const x=mix(x0,x1,k/4);o.push([x,-side*at(p,x,i)*depth])}return smooth(o)};
const headS='M-5 4L-4.500-8C-9-11-10-16-9.500-20C-8-30 8-30 9.500-20C10-14 8-8 4.500-7L5.500 4Z',headF='M-5 5V-8C-8-11-9.500-15-9.500-19C-9.500-31 9.500-31 9.500-19C9.500-15 8-11 5-8V5Z';
const footS='M-4.500-3C-2-5 3-5 5-3C9-1 15 1 16 4C16 6 14 6 12 6H-4C-7 6-7 0-4.500-3Z',footF='M-4-4H4C6 0 7 3 6 5.500C4 6.500-4 6.500-6 5.500C-7 3-6 0-4-4Z';
// a shape is [path, fill|0, stroke|0, strokeWidth]; .bb is its box
const S=(d,f,s,w,bb)=>{const a=[d.replace(/(\.\d)00/g,'$1'),f||0,s||0,w||0];a.bb=bb;return a};
export const circ=(x,y,r,f,s=INK,w=1.6)=>S(`M${n1(x-r)} ${n1(y)}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0Z`,f,s,w,[x-r,y-r,x+r,y+r]);
export const box=(x,y,w,h,f,r=2)=>S(`M${n1(x+r)} ${n1(y)}h${n1(w-2*r)}q${r} 0 ${r} ${r}v${n1(h-2*r)}q0 ${r} ${-r} ${r}h${n1(2*r-w)}q${-r} 0 ${-r} ${-r}v${n1(2*r-h)}q0 ${-r} ${r} ${-r}Z`,f,INK,1.6,[x,y,x+w,y+h]);
const bbl=(p,w)=>{const x=p.map(q=>q[0]),y=p.map(q=>q[1]);return[Math.min(...x)-w/2,Math.min(...y)-w/2,Math.max(...x)+w/2,Math.max(...y)+w/2]};
export const line=(p,c=BAR,w=2)=>[S('M'+p.map(q=>n1(q[0])+' '+n1(q[1])).join('L'),0,c,w,bbl(p,w))];
export const pad=(p,c=RACK,w=5)=>[...line(p,INK,w+3),...line(p,c,w)];
const plate=(r)=>[circ(0,0,r,TEAL,INK,2),circ(0,0,n1(r*.7),0,TEAL2,1.8),circ(0,0,n1(r*.27),BAR,INK,1.4)];
const ln=(d,c,w)=>S(d,0,c,w);
export const GEAR={
 bar:plate(20),bars:plate(14),db:plate(8.5),hub:[circ(0,0,3,BAR,INK,1.4)],
 kb:[S('M-6 5C-9-5 9-5 6 5',0,INK,5.4),S('M-6 5C-9-5 9-5 6 5',0,BAR,2.8),circ(0,13,9,TEAL,INK,1.8)],
 mb:[circ(0,0,10.5,TEAL,INK,1.8),ln('M-9-4C-3 0 3 0 9-4M-9 5C-3 1 3 1 9 5',TEAL2,1.6)],
 disc:plate(13),bag:[S('M-20-8C-10-11 10-11 20-8C23-3 23 3 20 8C10 11-10 11-20 8C-23 3-23-3-20-8Z',TEAL,INK,1.8),ln('M-9-9V9M9-9V9',TEAL2,1.8)],
 grip:[S('M0-7V7',0,INK,6),S('M0-7V7',0,PAD,3.4)],roller:[circ(0,0,6,PAD)],wheel:[circ(0,5,10,TEAL,INK,2),circ(0,5,3,BAR)],
 barF:[...pad([[-70,0],[70,0]],BAR,3),...[-1,1].flatMap(s=>[[48,16],[55,16],[62,12]].map(([x,h])=>box(s<0?-x-6:x,-h,6,2*h,TEAL,2.5)))],
 stick:pad([[-46,0],[46,0]],BAR,3),stickS:pad([[-20,0],[20,0]],BAR,3),
 strap:[ln('M0-6V3',BAND,3)],hammer:[...pad([[0,0],[34,0]],ROPE,3),box(30,-9,12,18,BAR,2)],
};
const link=(c,w,out)=>[...(out?[S('M0 0H100',0,INK,w+3)]:[]),S('M0 0H100',0,c,w)];
// ---------- solve a pose into joints ----------
export function solve(v,p){const J={};
 if(v=='S'){const h=p.h,l=p.l??0,sh=polar(h,LEN.to,l-90);
  const arm=(q,k)=>{let e,H,m=q[0];
   if(m=='A'){e=polar(sh,25,q[1]);H=polar(e,24,q[2])}
   else{let b=q[3]??1;if(m=='P')H=[q[1],q[2]];else if(m=='R')H=[sh[0]+q[1],sh[1]+q[2]];else if(m=='T'){const dn=polar([0,0],1,l+90),fr=polar([0,0],1,l);H=[sh[0]+dn[0]*q[1]+fr[0]*q[2],sh[1]+dn[1]*q[1]+fr[1]*q[2]]}
    else if(m=='X'){H=[q[1],sh[1]+Math.sqrt(Math.max(1,48.6**2-(q[1]-sh[0])**2))];b=1}
    const d=Math.hypot(H[0]-sh[0],H[1]-sh[1]);if(d>48.9)H=[sh[0]+(H[0]-sh[0])*48.9/d,sh[1]+(H[1]-sh[1])*48.9/d];e=ik(sh,H,25,24,b)}
   J['ua'+k]=seg(sh,e);J['fa'+k]=seg(e,H);J['ha'+k]=[...H,0,1]};
  const leg=(q,k)=>{let n,a,f;if(q[0]=='A'){n=polar(h,38,q[1]);a=polar(n,38,q[2]);f=q[3]??q[2]-90}else{a=[q[1],q[2]];f=q[3]??0;const d=Math.hypot(a[0]-h[0],a[1]-h[1]);if(d>75.9)a=[h[0]+(a[0]-h[0])*75.9/d,h[1]+(a[1]-h[1])*75.9/d];n=ik(h,a,38,38,q[4]??-1)}
   J['th'+k]=seg(h,n);J['sh'+k]=seg(n,a);J['ft'+k]=[...a,f,1]};
  J.to=[...h,l-90,1];J.hd=[...polar(sh,1,l-90),p.hd??(l<0?l:l*.6),1];arm(p.a,'');arm(p.a2||p.a,'2');leg(p.g,'');leg(p.g2||p.g,'2');
  J.nk=[...polar(polar(sh,2,l-90),6,l+180),0,1];J.hp=[...polar(h,11,l),0,1];J.bk=[...polar(polar(h,30,l-90),13,l+180),l,1];
 }else{const h=p.h,l=p.l??0,ts=p.ts??1,up=l-90,u=p.u??0,top=polar(h,46*ts,up);J.to=[...h,up,ts];J.hd=[...polar(polar(h,47*ts,up),p.hy??0,l+90),p.hd??l*.6,1];
  J.nk=[...polar(h,45*ts,up),l,1];J.hp=[h[0],h[1],0,1];
  for(const[s,k]of[[1,''],[-1,'2']]){const q=(s>0?p.aR:p.aL)||p.a,sh=polar(polar(h,42*ts+u,up),s*16,l);let e,H;const m=q[0];
   if(m=='A'){e=polar(sh,25,90-s*q[1]);H=polar(e,24,90-s*q[2])}
   else if(m=='E'){e=[sh[0]+s*q[1],sh[1]+q[2]];H=[sh[0]+s*q[3],sh[1]+q[4]]}
   else{H=m=='P'?[100+s*q[1],q[2]]:m=='G'?[q[1],q[2]]:[sh[0]+s*q[1],sh[1]+q[2]];const d=Math.hypot(H[0]-sh[0],H[1]-sh[1]);if(d>48.9)H=[sh[0]+(H[0]-sh[0])*48.9/d,sh[1]+(H[1]-sh[1])*48.9/d];const c=[ik(sh,H,25,24,1),ik(sh,H,25,24,-1)].sort((a,b)=>(s*b[0]+.2*b[1])-(s*a[0]+.2*a[1]));e=c[(q[3]??1)>0?0:1]}
   J['ua'+k]=seg(sh,e,25);J['fa'+k]=seg(e,H,24);J['ha'+k]=[...H,0,1];
   const g=(s>0?p.gR:p.gL)||p.g||['P',13,182],hj=polar(polar(h,-1,up),s*6.5,l);let n,a;
   if(g[0]=='A'){n=polar(hj,38,90-s*g[1]);a=polar(n,38,90-s*g[2])}else if(g[0]=='E'){n=[hj[0]+s*g[1],hj[1]+g[2]];a=[hj[0]+s*g[3],hj[1]+g[4]]}
   else{a=g[0]=='G'?[g[1],g[2]]:[100+s*g[1],g[2]];const d=Math.hypot(a[0]-hj[0],a[1]-hj[1]);if(d>75.9)a=[hj[0]+(a[0]-hj[0])*75.9/d,hj[1]+(a[1]-hj[1])*75.9/d];const c=[ik(hj,a,38,38,1),ik(hj,a,38,38,-1)].sort((x,y)=>s*(y[0]-x[0]));n=c[(g[3]??1)>0?0:1]}
   J['th'+k]=seg(hj,n,38);J['sh'+k]=seg(n,a,38);J['ft'+k]=[...a,p.fr?.[s>0?0:1]??0,1]}
 }
 J.mid=[(J.ha[0]+J.ha2[0])/2,(J.ha[1]+J.ha2[1])/2,Math.abs(J.ha[0]-J.ha2[0])>4&&v=='F'?Math.atan2(J.ha[1]-J.ha2[1],J.ha[0]-J.ha2[0])*D:0,1];
 return J}
const lerp=(a,b,t)=>typeof a=='number'?mix(a,b,t):Array.isArray(a)?a.map((x,i)=>typeof x=='number'?mix(x,b[i]??x,t):x):a;
export function poseAt(m,t){if(m.f)return m.f(t);const k=m.cyc?[...m.k,m.k[0]]:m.k,n=k.length-1;if(!n)return k[0];let i=Math.min(n-1,Math.floor(t*n)),f=t*n-i;if(!m.lin)f=(1-Math.cos(Math.PI*f))/2;const a=k[i],b=k[i+1],o={};for(const q in a)o[q]=lerp(a[q],b[q]??a[q],f);return o}
// keys that describe a limb in different ways are rewritten the same way so they blend
export function unify(m){if(!m.k||m.k.length<2)return m;const k=m.k.map(p=>({...p}));const lim=m.v=='S'?[['a','ua','fa','ha',''],['a2','ua2','fa2','ha2','a'],['g','th','sh','ft',''],['g2','th2','sh2','ft2','g']]:[['aR','ua','fa','ha','a'],['aL','ua2','fa2','ha2','a'],['gR','th','sh','ft','g'],['gL','th2','sh2','ft2','g']];
 const Js=k.map(p=>solve(m.v,p));for(const[q,u,f,h,def]of lim){const v=m.k.map(p=>p[q]||p[def]);if(v.some(x=>!x)&&v.every(x=>!x))continue;if(!m.k.some(p=>p[q])&&m.v=='F'&&v.every(x=>x&&x[0]==v[0][0]))continue;if(v.every(x=>x&&x[0]==v[0][0])){if(m.k.some(p=>p[q]))k.forEach((p,i)=>p[q]=v[i]);continue}
  let pa=null,pb=null;k.forEach((p,i)=>{const J=Js[i];if(m.v=='S'){if(q[0]=='a'&&v.every(x=>x&&'RTPX'.includes(x[0])))p[q]=['R',J[h][0]-J[u][0],J[h][1]-J[u][1],v[i][0]=='X'?1:v[i][3]??1];
    else{const un=(x,y)=>{if(y!=null){while(x-y>180)x-=360;while(x-y<-180)x+=360}return x};const a=pa=un(J[u][2],pa),b=pb=un(J[f][2],pb);p[q]=q[0]=='a'?['A',a,b]:['A',a,b,J[h][2]]}}
   else{const s=q[1]=='R'?1:-1;p[q]=['E',s*(J[f][0]-J[u][0]),J[f][1]-J[u][1],s*(J[h][0]-J[u][0]),J[h][1]-J[u][1]]}})}
 return{...m,k}}
// ---------- muscle patches ----------
const mir=p=>[p,p.map(([x,y])=>[x,-y]).reverse()];
function hot(v,target){const Pt=(k,a,b,s,d)=>[k,patch(PR[k.replace('2','')+(v=='F'&&PR[k.replace('2','')+'F']?'F':'')],a,b,s,d)],W=(k,a,b)=>[k,limb(PR[k.replace('2','')+(v=='F'&&PR[k.replace('2','')+'F']?'F':'')],-.7,a,b)],F=pts=>['to',smooth(pts)];
 const two=f=>[...f(''),...f('2')];
 if(v=='S')return({Chest:[Pt('to',19,42,1)],Lats:[Pt('to',14,38,-1)],Trapezius:[Pt('to',31,46,-1)],Abs:[Pt('to',2,24,1)],Obliques:[Pt('to',2,24,1,.5)],Shoulders:[W('ua',0,12)],Biceps:[Pt('ua',4,23,-1)],Triceps:[Pt('ua',4,23,1)],Brachialis:[Pt('ua',13,25,-1),W('fa',0,11)],Quads:[Pt('th',5,35,-1)],Hamstrings:[Pt('th',7,35,1)],Glutes:[Pt('th',-5,17,1)],Calves:[Pt('sh',4,25,1)],Shins:[Pt('sh',5,27,-1)],Adductors:[W('th',4,30)],Forearms:[W('fa',1,21)],'Lower back':[Pt('to',-2,17,-1)],Neck:[['hd','M-4.6 1L-4.3-8.500L4.3-8.500L5 1Z']]})[target];
 return({Chest:mir([[25,1.5],[24,8],[28,13.5],[36,14],[40,8],[39,1.500]]).map(F),Lats:[Pt('to',14,37,-1,-.5),Pt('to',14,37,1,-.5)],Trapezius:[F([[38,-9],[44,-13],[48,-7],[50,0],[48,7],[44,13],[38,9],[33,0]])],Abs:[F([[3,-6],[3,6],[14,6.500],[23,6],[23,-6],[14,-6.500]])],Obliques:[Pt('to',1,22,-1,-.35),Pt('to',1,22,1,-.35)],
  Shoulders:two(k=>[W('ua'+k,0,12)]),Biceps:two(k=>[W('ua'+k,6,22)]),Triceps:two(k=>[W('ua'+k,6,23)]),Brachialis:two(k=>[W('ua'+k,17,25),W('fa'+k,0,11)]),Quads:two(k=>[W('th'+k,5,31)]),Hamstrings:two(k=>[W('th'+k,8,33)]),Glutes:[Pt('to',-3,8,1,-.1),Pt('to',-3,8,-1,-.1),Pt('th',0,13,-1),Pt('th2',0,13,1)],Calves:two(k=>[W('sh'+k,3,22)]),Adductors:[Pt('th',4,30,1),Pt('th2',4,30,-1)],Forearms:two(k=>[W('fa'+k,1,21)])})[target]}
// ---------- drawing ----------
const o=d=>S(d,INK,INK,3.4),f=(d,c)=>S(d,c);
export function draw(m0,target,frames=14){const m=unify(m0),v=m.v,L=[],put=(k,s)=>{const q=L.at(-1);q&&q[0]==k?q[1].push(...s):L.push([k,[...s]])};
 const prof=k=>PR[k+'F']&&v=='F'?PR[k+'F']:PR[k],sh=k=>{const b=k.replace('2','');return b=='hd'?(v=='F'?headF:headS):b=='ft'?(v=='F'?footF:footS):limb(prof(b))};
 const blob=(ks,c)=>{ks.forEach(k=>put(k,[o(sh(k))]));ks.forEach(k=>put(k,[f(sh(k),c)]))};
 const H=hot(v,m.hot||target)||[],heat=ks=>H.forEach(([k,d])=>ks.includes(k)&&put(k,[f(d,HOT)]));
 const hand=(k,c)=>put('ha'+k,[circ(0,0,4.8,c)]),eq=m.eq||[];eq.forEach((e,i)=>e.n=e.to||typeof e.at=='function'?'q'+i:e.at);const Q=z=>eq.filter(e=>(e.z||'front')==z).forEach(e=>put(e.n,e.s));
 put(null,m.sc||[]);Q('back');
 if(v=='S'){blob(['ua2','fa2'],'b');hand('2','b');Q('farhand');blob(['ft2','sh2','th2'],'b');blob(['hd','to','ft','sh','th'],'a');heat(['to','th','sh','hd']);Q('mid');blob(['ua','fa'],'a');heat(['ua','fa']);hand('','a');Q('front')}
 else{const legs=['ft','sh','th','ft2','sh2','th2'];if(m.headFront){blob([...legs,'to'],'a');heat(['to','th','th2','sh','sh2']);blob(['hd'],'a')}else{blob([...legs,'hd','to'],'a');heat(['to','th','th2','sh','sh2'])}Q('mid');for(const k of['','2']){blob(['ua'+k,'fa'+k],'a');heat(['ua'+k,'fa'+k]);hand(k,'a')}Q('farhand');Q('front')}
 put(null,m.fg||[]);
 const cyc=!!(m.cyc||m.f&&!m.pp),N=cyc?frames+2:frames,T=[];for(let i=0;i<(cyc?N:N+1);i++)T.push(i/N);
 const jt=t=>{const p=poseAt(m,t),J=solve(v,p);for(const e of eq)if(e.to){const g=q=>Array.isArray(q)?q:typeof q=='function'?q(J,p):J[q],a=g(e.at),b=g(e.to),d=Math.hypot(b[0]-a[0],b[1]-a[1]);J[e.n]=[a[0],a[1],Math.atan2(b[1]-a[1],b[0]-a[0])*D,d/100]}else if(typeof e.at=='function'){J[e.n]=e.at(J,p)}
  return J};
 const fr=T.map(jt),key=jt(m.key??1),names=[...new Set(L.map(l=>l[0]).filter(Boolean))];
 // bounds
 const ext={hd:[0,-19,11],to:[0,0,11],ft:[6,2,8],ha:[0,0,6],ua:[0,0,7],fa:[0,0,6],th:[0,0,10],sh:[0,0,6.5]};
 const bounds=Js=>{const b=[1e9,1e9,-1e9,-1e9],add=(x,y,r)=>{b[0]=Math.min(b[0],x-r);b[1]=Math.min(b[1],y-r);b[2]=Math.max(b[2],x+r);b[3]=Math.max(b[3],y+r)};
  for(const J of Js)for(const[k,ss]of L){if(!k)continue;const[x,y,a,sx]=J[k],e=ext[k.replace('2','')],pt=(px,py)=>[x+px*sx*cos(a)-py*sin(a),y+px*sx*sin(a)+py*cos(a)];if(e)add(...pt(e[0],e[1]),e[2]);for(const s of ss)if(s.bb){const[p,q,r,t]=s.bb;[[p,q],[r,q],[p,t],[r,t]].forEach(c=>add(...pt(...c),0))}}
  for(const s of[...(m.sc||[]),...(m.fg||[])])if(s.bb&&!s.free){add(s.bb[0],s.bb[1],0);add(s.bb[2],s.bb[3],0)}
  const w=Math.max(b[2]-b[0],b[3]-b[1])*1.08;return[(b[0]+b[2]-w)/2,(b[1]+b[3]-w)/2,w,w].map(n1)};
 const tr={};names.forEach(k=>{let pa=null;const rows=fr.map(J=>{let[x,y,a,s]=J[k];if(pa!=null){while(a-pa>180)a-=360;while(a-pa<-180)a+=360}pa=a;return[n1(x),n1(y),n1(a),Math.round(s*1000)/1000]});if(cyc){const[x,y,a0,s]=rows[0];let a=a0;while(a-pa>180)a-=360;while(a-pa<-180)a+=360;rows.push([x,y,a,s])}tr[k]=rows.every(r=>r.join()==rows[0].join())?[rows[0]]:rows});
 const st={};names.forEach(k=>st[k]=[n1(key[k][0]),n1(key[k][1]),n1(key[k][2]),Math.round(key[k][3]*1000)/1000]);
 return{vb:bounds(fr),ivb:bounds([key]),cyc,dur:m.d??(cyc?1.1:1.4),layers:L,tracks:tr,still:st}}
// ---------- output ----------
export const THEME={dark:{a:'#d5dae0',b:'#a3abb5'},light:{a:'#8a97a8',b:'#667283'}};
export function svg(R,{theme='dark',anim=false,uid='k',name=''}={}){const C=c=>THEME[theme][c]||c,sh=([d,fi,s,w])=>`<path d="${d}"${fi?` fill="${C(fi)}"`:''}${s?` stroke="${C(s)}" stroke-width="${w}"`:''}/>`;
 const css=[],cl={};if(anim)Object.entries(R.tracks).forEach(([k,r],i)=>{if(r.length<2)return;const c=uid+i.toString(36);cl[k]=c;css.push(`@keyframes ${c}{${r.map(([x,y,a,s],j)=>`${n1(j/(r.length-1)*100)}%{transform:translate(${x}px,${y}px) rotate(${a}deg)${s!=1?` scale(${s},1)`:''}}`).join('')}}.${c}{animation:${c} ${R.dur}s linear infinite${R.cyc?'':' alternate'}}`)});
 const body=R.layers.map(([k,s])=>{const i=s.map(sh).join('');if(!k)return i;if(cl[k])return`<g class="${cl[k]}">${i}</g>`;const[x,y,a,q]=anim?R.tracks[k][0]:R.still[k];return`<g transform="translate(${x} ${y}) rotate(${a})${q!=1?` scale(${q} 1)`:''}">${i}</g>`}).join('');
 return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${(anim?R.vb:R.ivb).join(' ')}" fill="none" stroke-linecap="round" stroke-linejoin="round">${name?`<title>${name.replace(/&/g,'&amp;')}</title>`:''}${css.length?`<style>${css.join('')}@media(prefers-reduced-motion:reduce){g{animation-play-state:paused!important}}</style>`:''}${body}</svg>`}
export{link,PR};
