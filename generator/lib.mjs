import{GEAR,link,line,pad,box,circ,mix,polar,RACK,PAD,BAR,BAND,ROPE,INK,TEAL}from'./engine.mjs';
// Angles are on screen: 0 = right (forward in side view), 90 = down, -90 = up.
const D=180/Math.PI,CB='#9aa3ad';
const e=(at,s,z)=>({at,s:typeof s=='string'?GEAR[s]:s,z});
const cb=(x,y,to='ha',z='front')=>({at:[x,y],to,s:link(CB,1.8),z}),bd=(x,y,to='ha',z='front')=>({at:Array.isArray(x)||typeof x=='string'?x:[x,y],to,s:link(BAND,3),z}),lev=(x,y,to='ha',z='mid')=>({at:[x,y],to,s:link(PAD,5,1),z});
const bar=(g='bar')=>[e('ha',g,'back'),e('ha','hub')],hubz=e('ha','hub');
const both=g=>[e('ha2',g,'farhand'),e('ha',g)],one=g=>[e('ha',g)];
const tower=(x,y=14)=>[...pad([[x,y],[x,187]],RACK,5),circ(x,y,5,PAD)];
const floor=(a,b,y=188.5)=>line([[a,y],[b,y]],CB,1.6);
const gear=(k)=>k=='bar'?bar():k=='ez'?bar('bars'):k=='smith'?bar():k=='db'||k=='kb'?both(k):k=='1db'?one('db'):k=='1kb'?one('kb'):k=='disc'?one('disc'):k=='mb'?one('mb'):k=='bag'?one('bag'):[];
const V=(o={})=>({v:'S',...o}),F=(o={})=>({v:'F',...o});
const ST={h:[92,106.5],l:0,g:['P',92,182,0]};
const add=(m,o)=>({...m,...o,eq:[...(m.eq||[]),...(o.eq||[])],sc:[...(m.sc||[]),...(o.sc||[])]});
const each=(m,x)=>({...m,k:m.k.map(p=>({...p,...x}))});
// padded seat behind a torso leaning l at hip h
const seat=(h,l,{back=1,y=h[1]+14,w=44,x=h[0]-14,len=44}={})=>{const s=[...pad([[x+6,y],[x+4,186]],RACK,4),...pad([[x+w-6,y],[x+w-4,186]],RACK,4),...pad([[x,y],[x+w,y]],PAD,6)];if(back){const a=polar(polar(h,2,l-90),14.5,l+180),b=polar(polar(h,len,l-90),14.5,l+180);s.unshift(...pad([a,b],PAD,6))}return s};
const flat=(x0=38,x1=128,y=144)=>[...pad([[x0+10,y],[x0+10,186]],RACK,4),...pad([[x1-14,y],[x1-14,186]],RACK,4),...pad([[x0,y],[x1,y]],PAD,7)];

// ===== lying presses =====
const LIE={flat:{h:[120,129],l:-90,g:['P',152,182,0]},inc:{h:[112,140],l:-48,g:['P',150,182,0]},dec:{h:[112,122],l:-104,g:['A',14,96,0]},floor:{h:[116,175],l:-90,g:['P',148,182,0]},ball:{h:[112,136],l:-88,g:['P',146,182,0]}};
const LSC={flat:()=>flat(),inc:()=>seat([112,140],-48,{len:56}),dec:()=>[...pad([[58,126],[58,186]],RACK,4),...pad([[112,140],[112,186]],RACK,4),...pad([[44,122],[126,143]],PAD,7),...pad([[150,140],[150,186]],RACK,4)],floor:()=>floor(40,172),ball:()=>[circ(78,164,24,BAND)]};
const press=(where,g,{one:o1,a0,a1,more={}}={})=>{const b=LIE[where],s=where=='inc'?[20,-10]:where=='dec'?[8,-18]:[12,-16],t=where=='inc'?[6,-48]:where=='dec'?[4,-48]:[1,-48.5];
 const A=where=='floor'?[['A',12,-96],['A',-86,-92]]:[a0||['R',...s,1],a1||['R',...t,1]],k=A.map(a=>({...b,a,...(o1?{a2:where=='floor'?A[1]:['R',...t,1]}:{})}));
 return V({k,sc:LSC[where](),eq:o1?[e('ha',g.replace('1',''))]:gear(g),key:.75,...more})};
const smithRail=x=>pad([[x,20],[x,187]],RACK,4);
const armsOn=(where,A,g,o={})=>V({k:A.map(a=>({...LIE[where],a})),sc:LSC[where](),eq:gear(g),key:0,...o});
// lying fly drawn from above: bench runs up the page
const topFly=(g='db')=>F({k:[{h:[100,112],a:['E',22,9,45,3]},{h:[100,112],a:['E',12,15,-9,9]}].map(p=>({...p,g:['E',5,26,8,46]})),sc:[...pad([[100,30],[100,118]],PAD,30)],eq:both(g),key:.15});

// ===== push-ups and planks =====
const plank=(sy,o={})=>{const A=o.A||[30,170],L=122,th=Math.asin(Math.max(-1,Math.min(1,(A[1]-sy)/L))),q=l=>[A[0]+l*Math.cos(th),A[1]-l*Math.sin(th)];const h=q(75.8),sh=q(121.8);return{h,l:90-th*D,hd:62-th*D*.5,g:['P',...A,62],a:['P',o.hx??146,o.hy??183,1],_s:sh}};
const push=(o={})=>V({k:[plank(o.lo??163,o),plank(o.hi??135,o)],sc:[...floor(14,176),...(o.sc||[])],eq:o.eq||[],key:o.key??.6});
const elbowPlank=(o={})=>{const p=plank(158,o);const s=p._s;return{...p,a:['A',90,2]}};
const hold=(m,p,d=2)=>({...m,k:[p,{...p,h:[p.h[0],p.h[1]-1.6]}],d});

// ===== squats, hinges, lunges =====
const SQ={top:{h:[91,108],l:4,g:['P',92,182,0]},bot:{h:[66,147],l:36,g:['P',92,182,0]}};
const BKARM=['T',2,6.5,1];
const back=()=>[e('bk0','bar','back')];
const SQA={back:[['T',4,9,1],['T',4,9,1]],front:[['T',3,13,-1],['T',3,13,-1]],goblet:[['T',14,16,1],['T',14,16,1]],zercher:[['T',24,17,1],['T',24,17,1]],hang:[['X',96],['X',102]],out:[['A',88,88],['A',2,0]],over:[['A',-90,-90],['A',-88,-90]],hip:[['T',38,12,1],['T',38,12,1]]};
const atBack=J=>{const a=J.to[2],s=polar(J.to,43,a),p=polar(s,8,a-90);return[...p,0,1]};
const squat=(arm,g,o={})=>{const[t,b]=SQA[arm];return V({k:[{...SQ.bot,...(o.bot||{}),a:b},{...SQ.top,...(o.top||{}),a:t}],eq:arm=='back'?[{at:atBack,s:GEAR.bar,z:'back'},{at:atBack,s:GEAR.hub,z:'back'}]:gear(g),key:.1,...o.m})};
const HG={dead:[{h:[66,138],l:66},{h:[93,107],l:0}],rdl:[{h:[68,116],l:74},{h:[92,106.5],l:0}],sumo:[{h:[72,144],l:48},{h:[93,107],l:0}],high:[{h:[74,124],l:50},{h:[93,107],l:0}]};
const hinge=(k,g,o={})=>V({k:HG[k].map((p,i)=>({...p,hd:i?0:34,g:['P',92,182,0],a:o.a?.[i]||['X',o.x??106]})),eq:gear(g),key:.12,...o.m});
const lungeP={rev:[{h:[92,136],l:4,g:['P',122,182,0],g2:['P',42,176,42]},{h:[116,107],l:0,g:['P',118,182,0],g2:['P',112,182,0]}],stat:[{h:[88,140],l:3,g:['P',122,182,0],g2:['P',44,176,42]},{h:[88,117],l:0,g:['P',122,182,0],g2:['P',48,177,34]}],bulg:[{h:[96,142],l:14,g:['P',118,182,0],g2:['P',42,146,70]},{h:[100,110],l:4,g:['P',118,182,0],g2:['P',44,146,70]}]};
const lunge=(kind,g,arms,o={})=>V({k:lungeP[kind].map((p,i)=>({...p,a:Array.isArray(arms[0])?arms[i]:arms||['A',90,90]})),eq:gear(g),sc:kind=='bulg'?[...pad([[36,162],[36,186]],RACK,4),...pad([[60,162],[60,186]],RACK,4),...pad([[28,159],[68,159]],PAD,7)]:floor(20,150),key:.1,...o});
const HANG=['X',92],HANGA=['A',90,88];
const legF={st:['P',13,182]};
const cross=(up,g,o={})=>F({k:[{h:[96,131],l:4,a:up?.[0]||['A',4,2],gR:['G',98,182,1],gL:['G',134,177,1]},{h:[100,106],a:up?.[1]||['A',4,2],gR:['G',113,182,1],gL:['G',87,182,1]}],eq:gear(g),key:.1,sc:floor(50,150),...o});
const side1=(up,g,o={})=>F({k:[{h:[126,140],l:10,a:up?.[0]||['A',2,0],gR:['G',140,182,1],gL:['G',58,182,1]},{h:[100,107],a:up?.[1]||['A',4,2],gR:['G',113,182,1],gL:['G',87,182,1]}],eq:gear(g),key:.1,sc:floor(36,166),...o});
const step=(g,arm=['A',90,88],o={})=>V({k:[{h:[92,111],l:8,a:arm,g:['P',122,152,0],g2:['P',84,182,0]},{h:[120,78],l:0,a:arm,g:['P',122,152,0],g2:['P',116,152,0]}],sc:[box(100,159,52,29,RACK),...floor(50,160)],eq:gear(g),key:.2,...o});
const stepF=(g,o={})=>F({k:[{h:[108,112],l:4,a:['A',5,3],gR:['G',128,154,1],gL:['G',92,182,1]},{h:[126,80],a:['A',5,3],gR:['G',132,154,1],gL:['G',118,154,1]}],sc:[box(106,161,48,27,RACK),...floor(60,164)],eq:gear(g),key:.2,...o});

// ===== standing arms =====
const stand=(A,g,o={})=>V({k:A.map(a=>({...ST,...(o.p||{}),a})),eq:gear(g),key:.7,...o.m});
const CURL=[['A',90,82],['A',82,-58]],curl=(g,m={})=>stand(CURL,g,{m});
const seated=(A,g,{l=-3,sc,m}={})=>V({k:A.map(a=>({h:[90,139],l,g:['P',128,182,0],a})),sc:sc||seat([90,139],l),eq:gear(g),key:.7,...m});
const FR=(A,o={})=>F({k:A.map(a=>({h:[100,106],a,...(o.p||{})})),eq:gear(o.g),key:1,...o.m});
const SITF={h:[100,136],g:['E',9,10,10,46]},FS=(A,o={})=>FR(A,{...o,p:{...SITF,...(o.p||{})},m:{sc:[...pad([[100,92],[100,134]],PAD,42),...pad([[86,146],[86,186]],RACK,4),...pad([[114,146],[114,186]],RACK,4),...pad([[80,144],[120,144]],PAD,7)],...(o.m||{})}});
const PRESS=[['R',12,2,1],['R',14,-46,1]],PRESSD=[['R',16,-4,1],['R',8,-48,1]],RAISE=a=>[['A',8,5],['A',a,a-5]];
const barF=z=>[e('mid','barF',z)];
const hangArm=['A',7,4];
const CROSS=[['E',3,25,4,48],['E',4,24,-15,3]];

// ===== rows and pulls =====
const bent=(A,g,l=66,o={})=>V({k:A.map(a=>({h:[70,118],l,hd:36,g:['P',92,182,0],a,...(o.p||{})})),eq:gear(g),key:.75,...o.m});
const ROW=[['R',0,48.5,1],['R',-14,20,1]];
const dbRow=(g='1db')=>bent(ROW,g,72,{p:{a2:['P',134,146,-1]},m:{sc:flat(112,176,150)}});
const pulldown=(w0,w1,o={})=>F({k:[{...SITF,a:['P',w0,40,1]},{...SITF,l:0,a:['P',w1,88,1]}],sc:[...pad([[100,2],[100,140]],RACK,5),circ(100,4,5,PAD),...pad([[86,146],[86,186]],RACK,4),...pad([[114,146],[114,186]],RACK,4),...pad([[80,144],[120,144]],PAD,7)],eq:[cb(100,4,'mid','back'),e('mid',w0>24?'stick':'stickS','back')],key:.8,...o});
const pullup=(w,o={})=>F({k:[{h:[100,108],a:['P',w,20,1],g:['P',7,181,-1]},{h:[100,73],a:['P',w,20,1],g:['P',7,146,-1]}],sc:[...pad([[42,14],[42,187]],RACK,5),...pad([[158,14],[158,187]],RACK,5),...pad([[42,20],[158,20]],RACK,5)],key:.8,...o});
const seatRow=(o={})=>V({k:[{h:[76,150],l:6,a:['R',47,10,1]},{h:[76,150],l:-6,a:['T',26,14,1]}].map(p=>({...p,g:['P',138,158,-18]})),sc:[...pad([[56,165],[104,165]],PAD,7),...pad([[70,168],[70,186]],RACK,4),...pad([[92,168],[92,186]],RACK,4),...pad([[152,138],[158,176]],RACK,5),...tower(178,110)],eq:[cb(178,112),e('ha','grip')],key:.8,...o});
const cableStand=(A,x,y,o={})=>V({k:A.map(a=>({h:[82,107],l:o.l??2,g:['P',90,182,0],g2:o.g2||['P',74,182,0],a})),sc:tower(x,y),eq:[cb(x,y),e('ha',o.grip||'grip')],key:o.key??.75,...o.m});

// ===== floor =====
const SUP={h:[104,176],l:-90,g:['P',140,182,0]};
const floorV=(k,o={})=>V({k,sc:floor(20,184),key:.8,...o});
const HEAD=['T',-8,5,1];
const hangV=(k,o={})=>V({k:k.map(p=>({h:[100,116],l:0,a:['P',100,22,1],...p})),sc:[circ(100,20,4,RACK)],key:.85,...o});

// ===== cyclic gaits =====
const S=t=>Math.sin(t*2*Math.PI),Co=t=>Math.cos(t*2*Math.PI);
const gait=({lean=8,A=34,kn=88,arm=42,el=-80,bob=2,y0=182,back=0,hx=100,armFix,rise=0}={})=>t=>{const leg=u=>{const th=90-(A*S(u)+(back?-4:6)),lift=Math.max(0,Co(u)),sh=th+8+kn*lift*.95;return['A',th,sh,sh-90+(lift>.2?14:0)]},g=leg(t),g2=leg(t+.5),low=q=>38*Math.sin(q[1]/D)+38*Math.sin(q[2]/D),h=[hx,y0-Math.max(low(g),low(g2))-bob*Math.abs(S(t*2))*.6];const ar=u=>{const a=90+arm*S(u);return['A',a,a+el]};return{h,l:lean,hd:lean*.3,g,g2,a:armFix||ar(t),a2:armFix||ar(t+.5)}};
const cyc=(f,o={})=>V({f,key:.24,d:.9,...o});
const RUN={},WALK={A:22,kn:42,arm:22,el:-14,lean:3,bob:1},SPRINT={A:46,kn:112,arm:58,el:-92,lean:18};
const walkG=(g,o={})=>cyc(gait({...WALK,armFix:['A',90,88],...o}),{eq:gear(g),sc:floor(56,148),d:1.2});
const tread=(tilt=0)=>[...pad([[52,190+tilt*.4],[152,190-tilt]],PAD,7),...pad([[148,186-tilt],[156,96]],RACK,5),...pad([[156,96],[140,92]],RACK,4)];
const pedal=(o)=>{const{c,r=13,h,l,a,a2,fo=0}=o;return t=>{const p=u=>[c[0]+r*Co(u),c[1]+r*S(u)];return{h,l,hd:o.hd??l*.4,g:['P',...p(t),fo],g2:['P',...p(t+.5),fo],a:typeof a=='function'?a(t):a,a2:typeof a2=='function'?a2(t):a2??(typeof a=='function'?a(t):a)}}};
const wheel=(x,y,r)=>[circ(x,y,r,0,INK,6),circ(x,y,r,0,RACK,3.4),circ(x,y,3,BAR)];
const bikeFrame=(c,sx,sy,hx,hy)=>[...pad([[c[0],c[1]],[sx,sy]],RACK,4),...pad([[sx-9,sy],[sx+9,sy]],PAD,6),...pad([[c[0],c[1]],[hx-4,c[1]-30],[hx,hy]],RACK,4)];
// heel raise about the ball of the foot
const heel=(x,y,r)=>{const t=[x+13,y+5],a=r/D;return[t[0]-(13*Math.cos(a)-5*Math.sin(a)),t[1]-(13*Math.sin(a)+5*Math.cos(a)),r]};
const calf=(A,g,o={})=>{const y=o.y??182,x=92,mk=r=>{const[ax,ay,f]=heel(x,y,r);return{h:[ax,ay-75.6],l:0,g:['P',ax,ay,f],a:A,...(o.p||{})}};return V({k:[mk(o.lo??0),mk(34)],eq:gear(g),key:1,d:1,...o.m})};
const box1=(y=190)=>[box(92,y,40,9,RACK)];

const M={};const def=(ids,m)=>ids.split(' ').forEach(i=>{if(M[i])throw Error('dup '+i);M[i]=m});
// ---- chest
def('001',()=>press('flat','bar'));def('002',()=>press('inc','bar'));def('003',()=>press('dec','bar'));
def('004 236',()=>press('flat','db'));def('005',()=>press('inc','db'));def('006',()=>press('dec','db'));
def('030 033 332',()=>press('flat','db',{a0:['R',6,-15,1]}));def('331 387 407',()=>press('inc','db',{a0:['R',14,-14,1]}));def('208',()=>press('flat','disc'));
def('025',()=>press('flat','bar',{a0:['R',16,-14,1]}));def('087',()=>press('flat','bar',{a0:['R',-4,-17,1]}));
def('027 112',()=>press('flat','db',{one:1}));def('024 301',()=>press('floor','db'));def('368 372 375',()=>press('floor','kb',{one:1}));def('449',()=>press('floor','db',{one:1}));
def('017',()=>{const m=press('flat','bar',{a0:['R',4,-16,1],a1:['R',4,-48,1]});return add(m,{sc:smithRail(78)})});def('018',()=>{const m=press('inc','bar',{a0:['R',12,-14,1],a1:['R',12,-47,1]});return add(m,{sc:smithRail(90)})});
def('319 373 456 462',()=>press('ball','db',{one:1}));def('428',()=>press('ball','db'));def('393',()=>({...press('inc','db'),sc:[circ(84,158,29,BAND)]}));
def('007 206 474',()=>topFly());def('008',()=>topFly());
const xover=(ay,a,b,o={})=>FR([a,b],{p:{l:0,...(o.p||{})},m:{sc:[...tower(22,ay),...tower(178,ay)],eq:[cb(178,ay,'ha','back'),cb(22,ay,'ha2','back'),e('ha','grip'),e('ha2','grip')],key:.12,...(o.m||{})}});
const CLOSE=['E',11,17,-10,22];
def('009 348',()=>xover(40,['E',22,8,44,2],CLOSE));def('010',()=>xover(176,['E',15,19,30,37],['E',14,13,-9,2]));def('011',()=>xover(14,['E',22,2,42,-12],['E',7,23,-10,42]));
def('299 339',()=>{const m=xover(150,['E',22,8,44,8],['E',13,13,-9,4],{p:SITF});return add(m,{sc:[...pad([[100,92],[100,134]],PAD,28),...pad([[84,146],[84,186]],RACK,4),...pad([[116,146],[116,186]],RACK,4)]})});
const xone=(ay)=>F({k:[{h:[100,106],aR:['E',22,8,44,2],aL:['E',16,20,2,34]},{h:[100,106],aR:CLOSE,aL:['E',16,20,2,34]}],sc:tower(178,ay),eq:[cb(178,ay,'ha','back'),e('ha','grip')],key:.12});
def('353 357',()=>xone(48));
def('029 466',()=>{const m=xover(60,['E',22,8,44,2],CLOSE);m.eq=[bd(178,60,'ha','back'),bd(22,60,'ha2','back'),e('ha','grip'),e('ha2','grip')];return m});
def('367 382 435',()=>FR([['E',18,14,8,-2],['E',12,14,-8,6]],{m:{eq:[{at:'ha',to:'ha2',s:link(BAND,3)}],key:.3}}));
const CP=[['R',8,12,1],['R',47,3,1]],split={g:['P',112,182,0],g2:['P',66,177,30],h:[86,113],l:8};
const standPress=(x,y,k,o={})=>V({k:CP.map((a,i)=>({...split,a:o.up?[['R',8,10,1],['R',42,-22,1]][i]:a,...(o.one?{a2:['R',10,22,1]}:{})})),sc:k=='cb'?tower(x,y):pad([[x,20],[x,187]],RACK,4),eq:[(k=='cb'?cb:bd)(x,y,'ha','mid'),e('ha','grip')],key:.8});
def('022',()=>standPress(26,62,'cb'));def('365 414 442',()=>standPress(26,62,'cb',{one:1}));def('347',()=>standPress(26,120,'cb',{one:1,up:1}));def('028',()=>standPress(26,66,'bd'));def('337 400',()=>standPress(26,66,'bd',{one:1}));
def('023',()=>stand([['T',16,15,1],['R',46,6,1]],'disc'));
const machPress=(A,o={})=>add(seated(A,'',o),{eq:[lev(o.px??118,o.py??30,'ha','front'),e('ha','grip')],sc:pad([[o.px??118,o.py??30],[66,o.py??30],[66,186]],RACK,4)});
def('016',()=>machPress([['T',14,17,1],['T',10,46,1]]));def('031',()=>machPress([['R',12,8,1],['R',38,-26,1]],{l:-14}));def('101',()=>machPress([['R',12,0,1],['R',10,-47,1]],{py:20,px:150}));
def('019',()=>FS([['E',24,3,24,-19],['E',12,8,-5,-9]],{m:{eq:[e('fa',[box(4,-8,18,16,PAD,4)],'front'),e('fa2',[box(4,-8,18,16,PAD,4)],'front')],key:.1}}));
def('060',()=>FS([['E',14,10,2,3],['E',24,4,46,2]],{m:{eq:both('grip'),key:.9}}));
def('012 013',()=>push());def('014 249',()=>push({hx:138}));def('015',()=>push({A:[30,146],lo:160,hi:135,sc:[box(10,158,40,30,RACK)]}));
def('032',()=>push({eq:[e('bk',[box(-11,-3,22,6,TEAL,2)],'front')]}));def('321',()=>push({eq:both('db'),lo:158,hx:146,hy:178}));
def('421',()=>{const m=push({A:[34,172],lo:142,hi:116,hx:148,hy:156});return add(m,{eq:[{at:[150,14],to:'ha',s:link(BAND,3),z:'back'},e('ha','grip')],sc:line([[130,14],[170,14]],RACK,5)})});
def('026',()=>armsOn('flat',[['A',196,188],['A',272,270]],'1db',{key:.12}));def('317 369',()=>armsOn('inc',[['A',228,218],['A',276,272]],'1db',{key:.12}));
def('383',()=>V({k:[['A',84,4],['A',40,6]].map((a,i)=>({h:[72,132],l:i?74:80,hd:44,g:['P',36,178,50],a})),sc:flat(56,126,150),eq:gear('db'),key:.7}));
const land=(A,o={})=>V({k:A.map(a=>({...split,...(o.p||{}),a,a2:o.two?a:['A',100,60]})),sc:floor(40,192),eq:[lev(188,186,'ha','front'),e('ha','bars','back')],key:.8});
def('021 361',()=>land([['R',14,4,1],['R',36,-30,1]]));def('329 371',()=>land([['R',14,4,1],['R',36,-30,1]],{p:{...ST}}));
// ---- back
def('034 040',()=>bent(ROW,'bar',68));def('039',()=>add(bent(ROW,'',60),{eq:[lev(22,186,'ha','back'),...bar('bars')]}));def('045 334 401 415 422 378',()=>add(bent(ROW,'',66,{p:{a2:['A',112,60]}}),{eq:[lev(186,186,'ha','back'),e('ha','bars','back'),hubz]}));
def('450',()=>add(V({k:ROW.map(a=>({h:[76,144],l:62,hd:30,g:['P',98,182,0],g2:['P',40,180,60],a,a2:['A',100,40]})),sc:floor(20,190),key:.75}),{eq:[lev(188,186,'ha','back'),e('ha','bars','back'),hubz]}));
def('056 222 318 320 340 379',()=>dbRow());
const PRONE=(A,g,o={})=>V({k:A.map(a=>({h:[80,128],l:48,hd:34,g:['P',46,180,40],a,...(o.p||{})})),sc:[...pad([[84,146],[126,108]],PAD,7),...pad([[104,130],[104,186]],RACK,5),...pad([[84,186],[126,186]],RACK,4)],eq:gear(g),key:.8,...o.m});
def('046 214',()=>PRONE(ROW,'db'));def('488',()=>PRONE([['R',2,48,1],['R',-3,41,1]],'db',{m:{hot:'Trapezius'}}));def('072',()=>PRONE([['A',90,86],['A',88,-40]],'bar'));def('315',()=>PRONE([['A',90,88],['A',30,24]],'db'));
def('237',()=>V({k:[['R',0,48,1],['R',-10,22,1]].map(a=>({h:[74,112],l:90,hd:70,g:['A',178,182,80],a})),sc:[...pad([[20,128],[134,128]],PAD,7),...pad([[30,130],[30,186]],RACK,4),...pad([[84,130],[84,186]],RACK,4)],eq:gear('bar'),key:.75}));
def('035 054',()=>pullup(33));def('036',()=>pullup(15));def('055',()=>pullup(19));def('297',()=>pullup(20,{eq:[e('ha',[S0(ROPE)],'back'),e('ha2',[S0(ROPE)],'back')],k:[{h:[100,124],a:['P',18,38,1],g:['P',7,190,-1]},{h:[100,90],a:['P',18,38,1],g:['P',7,162,-1]}]}));
function S0(c){return Object.assign(['M0-20V10',0,c,5],{bb:[-3,-20,3,10]})}
def('234',()=>pullup(30,{eq:[bd(100,20,'ft','back')]}));
def('037 052 476',()=>pulldown(38,31));def('219',()=>pulldown(9,9));def('223',()=>pulldown(17,17));
def('487',()=>F({k:[{...SITF,aR:['P',18,40,1],aL:['E',14,20,-2,34]},{...SITF,aR:['P',22,90,1],aL:['E',14,20,-2,34]}],sc:pulldown(9,9).sc,eq:[cb(100,4,'ha','back'),e('ha','grip')],key:.8}));
def('038 282',()=>seatRow());def('053',()=>{const m=seatRow();m.k=m.k.map(p=>({...p,a2:['T',38,16,1]}));return m});
def('483',()=>V({k:[['R',47,4,1],['T',18,8,1]].map(a=>({h:[78,139],l:4,g:['P',116,182,0],a})),sc:[...seat([78,139],0,{back:0}),...pad([[106,86],[106,126]],PAD,8),...pad([[106,126],[112,186]],RACK,5),...pad([[112,186],[168,186],[168,60]],RACK,4)],eq:[lev(168,60,'ha','front'),e('ha','grip')],key:.8}));
def('408',()=>{const m=cableStand([['R',47,8,1],['T',24,8,1]],180,96);m.eq=[bd(180,96),e('ha','grip')];return m});
def('044',()=>V({k:[12,27].map(th=>{const A=[164,180],d=[-Math.cos(th/D),-Math.sin(th/D)];return{h:[A[0]+75.8*d[0],A[1]+75.8*d[1]],l:-90+th,hd:-90+th+8,g:['P',...A,-40],a:['P',50,106,1]}}),sc:[...pad([[50,60],[50,187]],RACK,5),...floor(24,186)],eq:[e('ha','hub')],key:.8}));
const susp=(A,o={})=>V({k:[24,40].map((th,i)=>{const B=[150,180],d=[-Math.cos(th/D),-Math.sin(th/D)];return{h:[B[0]+75.8*d[0],B[1]+75.8*d[1]],l:-90+th,hd:-90+th+8,g:['P',...B,-34],a:A[i]}}),sc:[...line([[56,12],[96,12]],RACK,5),...floor(24,176)],eq:[{at:[76,12],to:'ha',s:link(BAND,3),z:'back'},e('ha','grip')],key:.8,...o});
def('384',()=>susp([['P',70,84,1],['P',74,92,1]]));def('394',()=>susp([['P',70,84,1],['P',50,74,-1]]));
const strArm=()=>cableStand([['A',-22,-16],['A',74,80]],180,20,{l:14,m:{key:.35}});def('047',strArm);def('429 457',()=>{const m=strArm();m.eq=[bd(180,20),e('ha','grip')];return m});
def('482',()=>add(seated([['A',-100,-88],['A',60,56]],'',{l:-4}),{eq:[lev(92,92,'ha','front'),e('ha','grip')],sc:pad([[70,186],[70,40]],RACK,4),key:.2}));
def('486',()=>V({k:[['A',-104,-112],['A',62,66]].map((a,i)=>({h:[96,139],l:i?24:12,g:['P',134,182,0],a})),sc:[...seat([96,139],0,{back:0}),...tower(26,30)],eq:[cb(26,30),e('ha','grip')],key:.2}));
const shrug=(g,arm)=>F({k:[0,8].map(u=>({h:[100,106],u,a:arm})),eq:g=='bar'?barF():gear(g),key:1,d:1});
def('042',()=>shrug('bar',['A',6,2]));def('043',()=>shrug('db',hangArm));
def('048 051',()=>add(hinge(this_('048'),'bar'),{}));function this_(){return'dead'}
def('244',()=>hinge('dead','bar'));def('266',()=>add(hinge('dead','bar'),{sc:[box(74,189,44,10,RACK)]}));def('057',()=>hinge('sumo','bar',{x:96}));def('063',()=>hinge('sumo','bar'));
def('049',()=>hinge('rdl','bar'));def('050',()=>hinge('rdl','db'));def('144 252',()=>hinge('sumo','db'));def('333 336',()=>hinge('dead','db',{x:98}));def('345',()=>hinge('dead','kb',{x:98}));
def('271',()=>hinge('sumo','bar',{x:92}));
def('064',()=>{const m=squat('back');m.k=HG.rdl.map(p=>({...p,l:Math.min(p.l,70),hd:p.l*.5,g:['P',92,182,0],a:['T',4,9,1]}));return m});
def('058',()=>V({k:[{h:[96,112],l:142,hd:130},{h:[96,112],l:52,hd:44}].map(p=>({...p,g:['P',48,170,42],a:['T',12,12,1]})),sc:[...pad([[92,130],[108,122]],PAD,9),...pad([[100,130],[100,186]],RACK,5),...pad([[40,186],[126,186]],RACK,4),...pad([[42,160],[42,186]],RACK,5)],key:.85}));
def('277',()=>V({k:[{h:[108,128],l:88,hd:70,g:['A',176,182,90]},{h:[82,98],l:8,g:['A',106,182,90]}].map(p=>({...p,a:['T',14,12,1]})),sc:[...pad([[68,152],[92,152]],PAD,11),...pad([[80,156],[80,186]],RACK,5),...pad([[36,120],[36,186]],RACK,5),...pad([[36,186],[120,186]],RACK,4)],key:.6}));
def('059',()=>floorV([{h:[96,178],l:91,hd:84,a:['A',4,2],g:['A',179,181,120]},{h:[96,178],l:70,hd:50,a:['A',-22,-24],g:['A',194,200,130]}]));
const TOP=(a0,a1,g)=>F({k:[a0,a1].map((a,i)=>({h:[100,112],a,g:['A',4,2]})),sc:[...pad([[100,44],[100,126]],PAD,30)],eq:gear(g),key:1});
def('215 307',()=>TOP(['A',100,100],['A',152,152],''));
// ---- shoulders
const frontBent=(A,g,o={})=>F({k:A.map(a=>({h:[100,112],ts:.52,hy:11,a,g:['P',13,182]})),headFront:1,eq:gear(g),key:1,...o});
def('061 224 351',()=>frontBent([['A',6,3],['A',82,78]],'db'));def('350',()=>add(frontBent([['A',6,3],['A',82,78]],'db'),{sc:[circ(100,146,32,BAND)]}));
def('062 109',()=>F({k:[{h:[100,106],a:['E',10,8,-22,10]},{h:[100,106],a:['E',23,3,46,0]}],sc:[...tower(20,58),...tower(180,58)],eq:[cb(20,58,'ha','front'),cb(180,58,'ha2','front')],key:.9}));
def('041 116',()=>cableStand([['R',48,-6,-1],['R',18,-14,-1]],180,46));def('268',()=>{const m=cableStand([['R',48,-6,-1],['R',18,-14,-1]],180,46);m.eq=[bd(180,46),e('ha','grip')];return m});
def('096 118',()=>FR(PRESS,{m:{eq:barF()}}));def('106 257',()=>FR(PRESS,{m:{eq:barF('back')}}));
def('110',()=>F({k:[{h:[100,116],a:PRESS[0],g:['P',14,182,1]},{h:[100,106],a:PRESS[1],g:['P',13,182,1]}],eq:barF(),key:1}));
def('102',()=>add(FS(PRESS,{m:{eq:barF()}}),{sc:[...smithRail(44),...smithRail(156)]}));
def('097 300 452',()=>FR(PRESSD,{g:'db'}));def('225',()=>FS(PRESSD,{g:'db'}));def('098',()=>FS([['E',7,22,4,2],PRESSE()],{g:'db'}));function PRESSE(){return['E',6,-24,2,-47]}
def('113',()=>F({k:PRESSD.map(a=>({h:[100,106],aR:a,aL:hangArm})),eq:one('kb'),key:1}));
def('316 324 325 370',()=>F({k:[['R',2,-10],['R',24,-34],['R',8,-48],['R',-22,-40]].map(a=>({h:[100,106],aR:[...a,1],aL:['E',16,20,2,34]})),cyc:1,d:2.4,eq:one('db'),key:.4}));
const FLOORSIT={h:[100,166],g:['E',14,8,22,18]};
def('344 359',()=>FR(PRESSD,{g:'db',p:FLOORSIT,m:{sc:floor(40,160)}}));
def('105',()=>FR(RAISE(86),{g:'db'}));def('107',()=>FS(RAISE(86),{g:'db'}));def('485',()=>FR(RAISE(166),{g:'db',m:{key:.8}}));def('117',()=>FR(RAISE(146),{g:'db'}));def('293 431 463',()=>FR(RAISE(112),{g:'db'}));
def('314',()=>F({k:[{h:[100,106],aR:['A',8,5],aL:['A',8,5]},{h:[100,106],aR:['A',88,86],aL:['E',3,-3,4,-8]}],eq:both('db'),key:1}));
def('115 470',()=>FS(RAISE(84),{m:{eq:[e('ua',[box(12,-9,14,18,PAD,4)]),e('ua2',[box(12,-9,14,18,PAD,4)])]}}));
def('100',()=>F({k:[8,88].map(a=>({h:[100,106],aR:['A',a-(a<9?16:0),a-(a<9?20:4)],aL:['E',18,18,8,34]})),sc:tower(20,176),eq:[cb(20,176,'ha','mid'),e('ha','grip')],key:.9}));
def('111 341',()=>F({k:[6,84].map(a=>({h:[100,106],aR:['A',a,a-3],aL:['E',18,18,8,34]})),sc:floor(20,180),eq:[lev(30,186,'ha','back'),e('ha','bars')],key:.9}));
def('114',()=>FR(RAISE(86),{m:{eq:[bd('ft',0,'ha','back'),bd('ft2',0,'ha2','back')]}}));
const FRAISE=[['A',88,86],['A',2,-2]];
def('099',()=>stand(FRAISE,'db',{m:{key:.9}}));def('108',()=>stand(FRAISE,'disc',{m:{key:.9}}));def('294',()=>stand(FRAISE,'',{m:{key:.9,sc:tower(24,176),eq:[cb(24,176,'ha','mid'),e('ha','grip')]}}));
const UPR=[['E',4,25,-6,48],['E',24,-7,1,3]];
def('103',()=>FR(UPR,{m:{eq:barF()}}));def('280',()=>FR(UPR,{g:'db'}));def('311',()=>FR(UPR,{m:{sc:[box(84,184,32,7,RACK)],eq:[cb(100,182,'mid'),e('mid','stickS')]}}));
def('104',()=>FR([['E',12,8,2,2],['A',88,90]],{m:{eq:[{at:'ha',to:'ha2',s:link(BAND,3)}]}}));M['104']=()=>FR([['E',14,8,2,4],['E',24,3,47,1]],{m:{eq:[{at:'ha',to:'ha2',s:link(BAND,3)}],key:.9}});
def('346 390 468',()=>F({k:[['A',10,6],['A',86,4],['A',88,178],['A',150,176]].map(a=>({h:[100,106],a})),eq:both('db'),key:.66,d:2.4}));
def('396 403 410 417 424 438 445 459',()=>FR([['A',86,6],['A',88,176]],{g:'db',m:{key:.95}}));
def('267',()=>F({k:[['G',100,82],['G',126,50],['G',100,24],['G',74,50]].map(a=>({h:[100,106],a:[...a,1]})),cyc:1,d:2.2,eq:[e('mid','kb')],key:.25}));
def('322 323',()=>F({k:[[100,82,106],[126,62,122],[100,44,138],[74,62,122]].map(([x,y,h])=>({h:[100,h],a:['G',x,y+(h-106),1],g:['P',20,182,1]})),cyc:1,d:2.8,eq:[e('mid','kb')],key:.5}));M['323']=()=>{const m=M['322']();m.eq=[e('mid','db')];return m};
def('243',()=>V({f:t=>({h:[76,122],l:24,g:['P',92,182,0],a:['R',40,20+15*S(t),1],a2:['R',40,20-15*S(t),1]}),d:.6,key:.25,sc:floor(50,196),eq:[{at:'ha2',to:[192,184],s:link(ROPE,5,1),z:'back'},{at:'ha',to:[192,186],s:link(ROPE,5,1)}]}));
def('330',()=>pike({susp:1}));def('356',()=>pike({}));
function pike({susp:s}){return V({k:[{h:[82,102],l:142,hd:140,a:['P',134,180,1]},{h:[82,92],l:134,hd:128,a:['P',134,180,1]}].map(p=>({...p,g:['P',46,148,60]})),sc:[...(s?line([[26,14],[66,14]],RACK,5):[box(24,160,40,28,RACK)]),...floor(20,166)],eq:s?[{at:[46,14],to:'ft',s:link(BAND,3),z:'front'}]:[],key:.9})}
// ---- biceps & forearms
def('065 245',()=>curl('bar'));def('073',()=>curl('ez'));def('066 067 076 411',()=>curl('db'));def('074',()=>curl('bar',{key:.55}));def('255',()=>curl('ez',{key:.55}));
def('471',()=>seated(CURL,'db'));def('069 432',()=>seated([['A',98,88],['A',92,-44]],'db',{l:-34}));
def('068',()=>preacher('bar'));def('473',()=>preacher('',{eq:[lev(116,120,'ha','front'),e('ha','grip')]}));
function preacher(g,o={}){return V({k:[['A',46,44],['A',46,-92]].map(a=>({h:[78,139],l:8,g:['P',114,182,0],a})),sc:[...seat([78,139],0,{back:0,w:34}),...pad([[96,108],[118,130]],PAD,8),...pad([[112,130],[112,186]],RACK,5)],eq:g?gear(g):o.eq,key:.6})}
def('070 391',()=>V({k:[['A',80,92],['A',80,-30]].map(a=>({h:[80,139],l:38,hd:34,g:['P',112,182,0],a,a2:['A',70,40]})),sc:seat([80,139],0,{back:0}),eq:one('db'),key:.7}));
def('071 092 418',()=>cableStand([['A',86,60],['A',82,-58]],168,180));def('075',()=>cableStand([['A',86,60],['A',82,-58]],168,180));
def('492',()=>seated([['A',110,104],['A',100,-30]],'',{l:-30,m:{eq:[cb(20,176,'ha','mid'),e('ha','grip')],sc:[...seat([90,139],-30),...tower(20,176)]}}));
def('093 453',()=>stand([['A',90,78],['A',82,-58]],'',{m:{eq:[bd('ft',0,'ha','back'),e('ha','grip')]}}));
const xcurl=(g,eq,sc)=>F({k:CROSS.map(a=>({h:[100,106],aR:a,aL:hangArm})),eq:eq||both(g),sc,key:.9});
def('077 360',()=>xcurl('db'));def('397 404 425 439 446 461 464',()=>xcurl('',[cb(178,178,'ha','back'),e('ha','grip')],tower(178,178)));
def('343 349 355 363 386',()=>F({k:[CROSS[0],CROSS[1],['E',8,-24,3,-47]].map(a=>({h:[100,106],aR:a,aL:hangArm})),eq:both('db'),key:.5,d:2}));
const wrist=(g,hi,lo)=>V({k:[lo,hi].map(a=>({h:[78,139],l:30,hd:24,g:['P',114,182,0],a:['A',58,a]})),sc:seat([78,139],0,{back:0}),eq:gear(g),key:1,d:.9});
def('089',()=>wrist('bar',-12,14));def('090',()=>wrist('bar',-8,16));
def('276',()=>hold(stand([['A',92,90]],'disc'),{...ST,a:['A',92,90]}));
// ---- triceps
const PD=[['A',86,-22],['A',88,84]];
def('078 079',()=>cableStand(PD,132,12));def('084',()=>{const m=cableStand(PD,132,12);m.k=m.k.map(p=>({...p,a2:['A',100,70]}));return m});def('094',()=>{const m=cableStand(PD,132,12);m.eq=[bd(132,12),e('ha','grip')];return m});
def('080',()=>armsOn('flat',[['A',-98,-214],['A',-96,-92]],'ez',{key:.12}));def('081',()=>armsOn('flat',[['A',-98,-214],['A',-96,-92]],'db',{key:.12}));def('095',()=>armsOn('flat',[['A',-70,-190],['A',-90,-91]],'db',{key:.15}));
const OH=[['A',-94,-222],['A',-90,-88]];
def('091 290',()=>stand(OH,'1db',{m:{key:.12}}));def('088',()=>stand(OH,'ez',{m:{key:.12}}));def('083 261',()=>stand(OH,'',{m:{key:.15,sc:tower(26,176),eq:[cb(26,176,'ha','mid'),e('ha','grip')]}}));
def('085',()=>bent([['A',158,92],['A',158,160]],'db',68));
def('481',()=>V({k:[['A',44,-80],['A',44,40]].map(a=>({h:[78,139],l:6,g:['P',114,182,0],a})),sc:[...seat([78,139],0,{back:0,w:34}),...pad([[96,108],[118,130]],PAD,8),...pad([[112,130],[112,186]],RACK,5)],eq:[lev(116,122,'ha','front'),e('ha','grip')],key:.8}));
const dipM=()=>V({k:[['A',146,40],['A',104,84]].map(a=>({h:[90,139],l:2,g:['P',128,182,0],a})),sc:seat([90,139],-3),eq:[lev(150,150,'ha','front'),e('ha','grip')],key:.9});
def('256 475',dipM);
const dip=(l)=>V({k:[{h:[88-l*.2,126],l:l+10},{h:[96-l*.2,102],l}].map(p=>({...p,g:['A',98,168,110],a:['P',100,106,1]})),sc:[...pad([[72,108],[134,108]],RACK,5),...pad([[128,108],[128,187]],RACK,5)],key:.3});
def('020',()=>dip(18));def('082',()=>dip(2));
def('209',()=>V({k:[{h:[94,160],l:2},{h:[92,136],l:-2}].map(p=>({...p,g:['P',156,180,-20],a:['P',76,138,1]})),sc:flat(30,82,146),key:.3}));
// ---- legs
def('119 137',()=>squat('back'));def('120',()=>squat('front','bar'));def('121 143 251',()=>squat('goblet','1kb'));def('231',()=>squat('zercher','bar'));def('149',()=>squat('out'));
def('136',()=>add(squat('back','',{bot:{h:[62,146]}}),{sc:[box(34,160,40,28,RACK)]}));def('139',()=>add(squat('back','',{top:{h:[88,108],l:0},bot:{h:[74,148],l:14}}),{sc:smithRail(80)}));
def('138',()=>F({k:[{h:[100,140],a:['E',18,16,12,2],g:['P',36,182,1]},{h:[100,114],a:['E',18,16,12,2],g:['P',34,182,1]}],eq:[e('nk','barF','back')],key:.1}));
def('269',()=>{const m=squat('goblet','');m.eq=[lev(188,186,'ha','front'),e('ha','bars','back')];return m});def('352',()=>squat('over','1kb'));M['352']=()=>{const m=squat('over','1kb');m.k=m.k.map(p=>({...p,l:p.l*.6,a2:['A',70,70]}));return m};
def('122 477',()=>legPress());def('272',()=>legPress({one:1}));def('152 194',()=>legPress({calf:1}));
function legPress({one:o1,calf:c}={}){const h=[66,150],dir=-36,P=(d,r=0)=>{const a=polar(h,d,dir);return['P',a[0],a[1],dir-90+r]},pl=[...pad([[-16,10],[22,10]],PAD,6)];const lo=c?P(74,16):P(46),hi=c?P(75,-16):P(74);
 return V({k:[lo,hi].map(g=>({h,l:-52,hd:-40,g,g2:o1?P(46):g,a:['T',40,8,1]})),sc:[...seat(h,-52,{len:58,w:34}),...pad([[86,186],[176,120]],RACK,5),...pad([[60,186],[176,186],[176,120]],RACK,4)],eq:[{at:J=>[J.ft[0],J.ft[1],dir-90,1],s:pl,z:'back'}],key:c?1:.15,d:c?1:1.4})}
def('123 147',()=>{const m=squat('back','',{top:{h:[84,112],l:-16,g:['P',112,180,0]},bot:{h:[78,146],l:-16,g:['P',112,180,0]}});m.k=m.k.map(p=>({...p,a:['T',6,12,1]}));m.eq=[{at:J=>[J.to[0],J.to[1],J.to[2],1],s:pad([[-6,-15],[50,-15]],PAD,7),z:'back'}];m.sc=[...pad([[46,40],[92,187]],RACK,5),...pad([[92,190],[140,190]],RACK,5)];return m});
def('148',()=>add(squat('goblet','',{}),{eq:[{at:'hp',to:J=>[J.hp[0]+4,176],s:link(PAD,3),z:'front'},{at:J=>[J.hp[0]+4,176-Math.max(0,(J.hp[1]-108)*.2),0,1],s:GEAR.disc,z:'front'}],sc:[box(70,189,44,8,RACK)]}));
def('140',()=>V({k:[{h:[92,140],l:-34,g:['P',...heel(76,182,46)]},{h:[90,107],l:-2,g:['P',...heel(88,182,8)]}].map(p=>({...p,a:['T',14,14,1]})),sc:floor(50,150),key:.12}));
def('141',()=>{const p={h:[70,142],l:0,g:['P',106,182,0],a:['T',38,16,1]};return add(hold(V({key:0}),p),{sc:[box(44,40,12,148,RACK),...floor(44,150)]})});def('402',()=>V({k:[{h:[70,142]},{h:[70,112]}].map(p=>({...p,l:0,g:['P',104,182,0],a:['A',60,40]})),sc:[box(44,40,12,148,RACK),...floor(44,150)],key:.1}));
def('124 308',()=>lunge('bulg','db',HANGA));def('125',()=>lunge('stat','',['T',38,8,1]));def('126',()=>lunge('rev','db',HANGA));def('127',()=>lunge('stat','db',HANGA));
def('145',()=>{const m=lunge('stat','',['T',4,9,1]);m.eq=[{at:atBack,s:GEAR.bar,z:'back'}];return m});def('285',()=>{const m=lunge('stat','',['T',4,9,1]);m.eq=[{at:atBack,s:GEAR.bar,z:'back'}];return add(m,{sc:smithRail(81)})});def('262',()=>lunge('rev','1kb',['T',14,16,1]));
def('338 380 385',()=>lunge('rev','db',[['R',12,2,1],['R',2,-48,1]],{key:.05}));
const EXT=(A,B,o={})=>V({k:[A,B].map(g=>({h:[90,139],l:-6,g,a:['T',40,2,1]})),sc:[...seat([90,139],-6,{w:48}),...(o.sc||[])],eq:[{at:'sh',s:[...pad([[0,0],[34,0]],PAD,3)],z:'back'},{at:'sh',s:[circ(33,o.under?9:-9,6,PAD)],z:'front'}],key:o.key});
def('128',()=>EXT(['A',4,96],['A',2,4],{key:.9}));def('130',()=>EXT(['A',4,8],['A',4,112],{under:1,key:.7}));
def('129 309',()=>V({k:[['A',178,182,110],['A',178,276,190]].map(g=>({h:[98,132],l:92,hd:70,g,a:['A',86,20]})),sc:flat(50,160,148),eq:[{at:'sh',s:[circ(33,-9,6,PAD)],z:'front'}],key:.75}));
def('310',()=>V({k:[['A',94,96,6],['A',94,186,96]].map(g=>({h:[92,106.5],l:8,g,g2:['P',92,182,0],a:['A',50,0]})),sc:[...pad([[134,82],[134,187]],RACK,5),...tower(24,178)],eq:[cb(24,178,'ft','front')],key:.8}));
def('480',()=>V({k:[['A',92,176,90],['A',92,262,170]].map(g=>({h:[96,118],l:52,hd:36,g,g2:['A',92,176,90],a:['A',70,10]})),sc:[...pad([[74,164],[112,164]],PAD,7),...pad([[92,168],[92,186]],RACK,5),...pad([[120,118],[142,118]],PAD,7),...pad([[132,120],[132,186]],RACK,4)],key:.8}));
const thrust=(g,o={})=>{const sh=o.floor?[56,177]:[58,134],K=(h,ga)=>{const l=Math.atan2(sh[1]-h[1],sh[0]-h[0])*D+90,u=l>90?l-360:l;const hh=[sh[0]-46*Math.cos((u-90)/D),sh[1]-46*Math.sin((u-90)/D)];return{h:hh,l:u,hd:o.floor?-90:-72,...ga,a:o.a||['T',36,12,1]}},fx=o.floor?136:140;
 const g1={g:['P',fx,182,0]},g2=o.one?{g2:['A',-24,-14,-60]}:o.march?{g2:['A',-60,60,0]}:{};return V({k:[K(o.floor?[104,177]:[92,166],{...g1,...g2}),K(o.floor?[100,152]:[106,134],{...g1,...g2,...(o.march?{g2:['A',-80,70,0]}:{})})],sc:o.floor?floor(26,164):[...flat(24,70,150),...floor(60,170)],eq:g=='bar'?[{at:J=>{const q=polar([J.to[0],J.to[1]],12,J.to[2]+90);return[...q,0,1]},s:GEAR.bar,z:'back'},{at:J=>{const q=polar([J.to[0],J.to[1]],12,J.to[2]+90);return[...q,0,1]},s:GEAR.hub,z:'front'}]:g=='db'?[{at:J=>{const q=polar([J.to[0],J.to[1]],15,J.to[2]+90);return[...q,0,1]},s:GEAR.db,z:'front'}]:o.eq||[],key:.9})};
def('131',()=>thrust('bar'));def('132',()=>thrust('db'));def('134 207 312',()=>thrust('bar',{one:1}));def('133',()=>thrust('',{floor:1,a:['A',12,8]}));def('354',()=>thrust('',{floor:1,march:1,a:['A',12,8],eq:[e('th',[S1(BAND)],'front')]}));def('374',()=>thrust('',{floor:1,a:['A',-90,-90],eq:one('db')}));
function S1(c){return Object.assign(['M32-8V8',0,c,5],{bb:[28,-9,36,9]})}
def('135',()=>step(''));def('220',()=>step('db'));def('444 416',()=>stepF('db'));def('364 437',()=>stepF('db'));def('467',()=>stepF('kb'));
def('491',()=>V({k:[{h:[112,80],l:0,g:['P',114,152,0],g2:['P',104,152,0]},{h:[98,104],l:12,g:['P',114,152,0],g2:['P',74,180,20]}].map(p=>({...p,a:['A',50,20]})),sc:[box(92,159,52,29,RACK),...floor(50,160)],key:.8}));
const SWG=(o={})=>V({k:[{h:[68,122],l:58,hd:30,a:['A',122,126]},{h:[92,107],l:-3,hd:0,a:['A',4,2]}].map(p=>({...p,g:['P',92,182,0]})),eq:one('kb'),key:.9,d:1,...o});
def('142',()=>SWG());def('327',()=>F({k:[['G',100,112],['G',146,86],['G',100,72],['G',54,86]].map(a=>({h:[100,106],a:[...a,1]})),cyc:1,d:1.8,eq:[e('mid','kb')],key:.25}));
def('146',()=>V({k:[{h:[68,120],l:64,hd:34,a:['A',126,130]},{h:[96,107],l:-2,hd:0,a:['A',84,84]}].map(p=>({...p,g:['P',92,182,0]})),sc:tower(20,172),eq:[cb(20,172,'ha','mid'),e('ha','grip')],key:.12}));
def('150 381 423',()=>cross(0,'db'));def('377',()=>cross([['R',16,-2,1],['R',8,-48,1]],'db'));def('389 458',()=>cross([['A',5,3],['A',86,82]],'db',{key:.85}));def('430',()=>cross([['E',4,24,-4,48],['A',4,2]],'db'));
def('151',()=>V({k:[72,6].map(a=>{const k=[76,180],h=polar(k,38,a-90);return{h,l:a,hd:a*.6,g:['A',a+90,180,90],a:['T',16,14,1]}}),sc:[...floor(16,176),...pad([[40,166],[40,186]],RACK,6)],key:.35}));
def('153',()=>side1([['E',12,18,-10,18],['A',5,3]],''));def('238',()=>side1([['E',12,18,-10,18],['E',12,18,-10,18]],''));def('395',()=>side1([['E',12,18,-10,18],['A',5,3]],''));def('335',()=>side1([['A',2,0],['E',4,24,6,2]],'db'));def('362',()=>side1([['R',16,-2,1],['R',8,-48,1]],'db'));def('409 451',()=>side1([['E',3,25,4,48],['A',4,2]],'db'));
def('154',()=>V({k:[{h:[72,150],l:32,g:['P',92,182,0],g2:['A',-4,-2,-80],a:['A',4,0]},{h:[91,107.500],l:3,g:['P',92,182,0],g2:['A',56,62,-20],a:['A',50,40]}],sc:floor(56,170),key:.1}));
def('155 287',()=>cyc(gait({A:36,kn:70,lean:52,armFix:['A',30,6],hx:74}),{sc:[...pad([[120,190],[188,190]],PAD,6),...pad([[132,88],[136,188]],RACK,5),...pad([[162,132],[162,188]],RACK,5),box(148,158,28,9,TEAL),box(148,170,28,9,TEAL),...floor(20,190,194)]}));
def('156',()=>cyc(gait({A:26,kn:50,lean:-14,armFix:['A',16,4],back:1,hx:66}),{sc:[box(168,172,24,14,TEAL),...pad([[156,190],[200,190]],PAD,6),...floor(20,200,194)],eq:[{at:'ha',to:[162,178],s:link(ROPE,3),z:'front'}]}));
def('086',()=>V({k:[['A',92,94,4],['A',140,146,50]].map((g,i)=>({h:[92,106.5],l:i?24:14,g,g2:['P',92,182,0],a:['A',40,-4]})),sc:tower(172,178),eq:[cb(172,178,'ft','front')],key:.9}));
def('232',()=>V({k:[['A',72,110,16],['A',140,146,50]].map(g=>({h:[92,106.5],l:36,hd:24,g,g2:['P',92,182,0],a:['A',40,-6]})),sc:[...pad([[118,96],[132,116]],PAD,7),...pad([[128,112],[140,187]],RACK,5)],key:.9}));
def('376',()=>V({k:[['A',92,180,90],['A',182,190,110]].map(g=>({h:[84,144],l:80,hd:60,g,g2:['A',92,180,90],a:['A',90,90]})),sc:floor(16,170,186),eq:[{at:'ha',to:'ft',s:link(BAND,3),z:'back'}],key:.9}));
const hipC=(dir,x)=>F({k:[{h:[100,106],aR:['E',18,18,6,36],aL:['E',18,18,6,36],gL:['P',10,182,1],gR:['A',dir>0?-10:34,dir>0?-10:32]},{h:[100,106],aR:['E',18,18,6,36],aL:['E',18,18,6,36],gL:['P',10,182,1],gR:['A',dir>0?36:-14,dir>0?34:-14]}],sc:tower(x,178),eq:[cb(x,178,'ft','front')],key:.9});
def('288',()=>hipC(1,24));def('250',()=>hipC(-1,178));
const hipM=(a,b,s)=>F({k:[a,b].map(x=>({...SITF,a:['E',10,22,8,42],g:['E',x,9,x+1,44]})),sc:FS([hangArm]).sc,eq:[e('th',[box(26,s<0?-15:6,12,9,PAD,3)]),e('th2',[box(26,s>0?-15:6,12,9,PAD,3)])],key:.9});
def('478',()=>hipM(4,30,-1));def('479',()=>hipM(30,4,1));
def('239 292',()=>V({k:[['A',100,96,20],['A',182,184,110]].map(g=>({h:[84,118],l:90,hd:74,g,a:['A',86,30]})),sc:[...pad([[76,136],[148,136]],PAD,7),...pad([[100,138],[100,186]],RACK,5),...pad([[138,138],[138,186]],RACK,5)],key:.9}));
// ---- calves
def('187',()=>calf(['T',4,10,1],'',{y:180,lo:-12,m:{sc:box1(187),eq:[{at:J=>[J.hd[0]-4,J.hd[1]-2,0,1],s:pad([[-12,6],[16,6]],PAD,7),z:'front'}]}}));def('196',()=>calf(HANG,'db',{y:180,lo:-12,m:{sc:box1(187)}}));def('190',()=>calf(['A',60,20],'',{y:180,lo:-12,p:{g2:['A',84,160,70]},m:{sc:box1(187)}}));def('217',()=>calf(['T',38,6,1],''));def('191',()=>calf(HANG,'db',{y:180,lo:-12,m:{sc:box1(187)}}));
def('192',()=>calf(['T',4,9,1],'',{m:{eq:[{at:atBack,s:GEAR.bar,z:'back'}]}}));def('193',()=>calf(['T',4,9,1],'',{m:{eq:[{at:atBack,s:GEAR.bar,z:'back'}],sc:smithRail(84)}}));def('197',()=>calf(['A',74,50],'',{m:{eq:[bd('ft',0,'ha','back'),e('ha','grip')]}}));def('198',()=>calf(['A',60,30],'',{y:164,lo:-14,m:{sc:[box(94,171,60,17,RACK),box(120,154,34,17,RACK)]}}));
def('189',()=>calf(['A',60,20],'',{y:180,lo:-12,p:{l:78,hd:60},m:{sc:[...box1(187),...pad([[130,118],[160,118]],PAD,7),...pad([[150,120],[150,187]],RACK,5)]}}));
const seatCalf=(eq)=>V({k:[-8,30].map(r=>{const[x,y,f]=heel(124,180,r);return{h:[84,139],l:4,g:['P',x,y,f],a:['T',36,18,1]}}),sc:[...seat([84,139],0,{back:0}),box(124,187,34,9,RACK)],eq,key:1,d:1});
def('188',()=>seatCalf([{at:'sh',s:pad([[-9,-12],[-9,12]],PAD,8),z:'front'}]));def('270',()=>seatCalf([{at:J=>[J.sh[0]-6,J.sh[1]-13,0,1],s:GEAR.db,z:'front'}]));
def('490',()=>V({k:[0,-24].map(f=>({h:[70,108],l:-6,g:['P',100,180,f],a:['T',36,6,1]})),hot:'Shins',sc:[box(38,40,12,148,RACK),...floor(38,140)],key:1,d:1}));
const ROPEARC=(t,up)=>{const y=Math.sin(t*2*Math.PI);return y};
const jump=(o={})=>V({f:t=>{const u=Math.max(0,S(t)),r=20+u*16;const[ax,ay,f]=heel(92,182-9*u,r);return{h:[ax+2,ay-74],l:3,g:['P',ax,ay,f],a:['A',104,28]}},d:.7,key:.25,sc:floor(40,150,192),eq:[{at:J=>[J.ha[0],J.ha[1],0,1],s:[Object.assign(['M0 0C40 30 20 74-16 76C-60 74-60-110-10-110C40-110 44-40 0 0',0,ROPE,2.4],{bb:[-52,-112,34,78]})],z:'back'}],...o});
def('195 247',()=>jump());
// ---- abs
const CR=(l,o={})=>({h:[108,176],l,g:['P',142,182,0],a:o.a||HEAD,...o});
def('157',()=>floorV([CR(-88),CR(-58,{hd:-40})]));def('179',()=>floorV([CR(-88,{a:['T',12,12,1]}),CR(-58,{hd:-40,a:['T',12,12,1]})],{eq:one('disc')}));
def('246',()=>floorV([CR(-88),CR(-8,{hd:0})],{key:.65}));def('313',()=>floorV([CR(-88,{a:['A',182,180]}),CR(-6,{hd:0,a:['A',272,270]})],{key:.7}));
def('172',()=>V({k:[CRD(-118),CRD(-30)],sc:[...pad([[50,164],[126,132]],PAD,7),...pad([[118,136],[118,186]],RACK,4),...pad([[62,160],[62,186]],RACK,4),...pad([[150,132],[150,186]],RACK,4)],key:.7}));function CRD(l){return{h:[112,124],l,hd:l*.9,g:['A',-24,72,-10],a:HEAD}}
def('216',()=>V({k:[['A',-20,60,-20],['A',-120,-60,-120]].map((g,i)=>({h:[104,136],l:-112,hd:-104,g,a:['A',188,230]})),sc:[...pad([[44,170],[126,140]],PAD,7),...pad([[118,144],[118,186]],RACK,4)],key:.85}));
def('233',()=>V({k:[-96,-62].map(l=>({h:[108,138],l,hd:l*.85,g:['P',146,182,0],a:HEAD})),sc:[circ(92,165,24,BAND),...floor(40,170)],key:.9}));
def('286',()=>add(seated([['T',-4,12,1],['T',-4,12,1]],''),{eq:[lev(70,60,'ha','front'),e('ha','grip')]}));M['286']=()=>{const m=seated([['T',-4,12,1],['T',-4,12,1]],'');m.k[1]={...m.k[1],l:34};m.eq=[{at:'to',s:pad([[34,14],[46,14]],PAD,8),z:'front'}];m.key=.9;return m};
def('158',()=>floorV([],{f:t=>({h:[104,174],l:-62,hd:-46,a:HEAD,g:['A',-62+34*(.5+.5*Co(t)),20-26*(.5+.5*Co(t))+34*(.5-.5*Co(t)),-30],g2:['A',-62+34*(.5-.5*Co(t)),20-26*(.5-.5*Co(t))+34*(.5+.5*Co(t)),-30]}),key:0,d:1.4}));
def('159',()=>add(hold(V({key:0}),elbowPlank()),{sc:floor(14,176)}));def('186',()=>add(hold(V({key:0}),elbowPlank()),{sc:floor(14,176),eq:[e('bk',[box(-13,-4,26,8,TEAL,2)],'front')]}));
def('291',()=>V({k:[plank(118,{A:[30,170]}),plank(120,{A:[30,170]})].map(p=>({...p,a:['A',92,6]})),d:2,sc:[...floor(14,176),circ(150,161,26,BAND)],key:0}));
const sidePl=(sc=[],o={})=>F({k:[{h:[98,157],l:73,q:-77},{h:[98,150],l:68,q:-70}].map(({q,...p})=>({...p,aR:['A',0,90],aL:['A',p.l,p.l],gR:['A',q+(o.up||0),q+(o.up||0)],gL:['A',-q-4-(o.up||0)*1.2,-q-4-(o.up||0)*1.2]})),sc:[...floor(14,176),...sc],key:.9});
def('160',()=>sidePl());def('181',()=>sidePl(flat(10,50,170),{up:-12}));
def('161',()=>hangV([{g:['A',92,94,30]},{g:['A',0,2,-70]}]));def('162',()=>hangV([{g:['A',92,94,30]},{g:['A',-6,92,0]}]));
def('259',()=>F({k:[-58,58].map(a=>({h:[100,108],a:['P',22,20,1],gR:['A',180+a,180+a],gL:['A',180-a,180-a]})),sc:[...pad([[42,20],[158,20]],RACK,5)],key:.9}));M['259']=()=>F({k:[-62,62].map(a=>({h:[100,108],a:['P',22,20,1],gR:['A',a,a],gL:['A',-a,-a]})),sc:pad([[42,20],[158,20]],RACK,5),key:.9,d:1.6});
def('163',()=>V({k:[{h:[72,142],l:34,hd:30,a:['P',108,175,1]},{h:[92,152],l:74,hd:60,a:['P',176,175,1]}].map(p=>({...p,g:['A',0,0]})).map((p,i)=>({...p,g:['A',i?120:95,181,90]})),sc:floor(16,196,190),eq:one('wheel'),key:.7}));
def('164',()=>V({k:[8,72].map(l=>({h:[74,142],l,hd:l+6,g:['A',94,180,90],a:['T',-6,13,1]})),sc:[...tower(132,10),...floor(20,150,186)],eq:[cb(132,10),e('ha','grip')],key:.8}));
const twist=(g,o={})=>F({k:[['G',58,136],['G',142,136]].map((a,i)=>({h:[100,154],l:i?8:-8,a:[...a,1],g:['E',12,-14,8,20]})),eq:[e('mid',g)],sc:floor(44,156,186),key:.95,...o});
def('165 229 398 454',()=>twist('mb'));def('258',()=>twist('db'));
const climb=(o={})=>V({f:t=>{const p=plank(135),c=.5+.5*Co(t),L=u=>{const x=mix(40,104,u),y=mix(172,166,u)-10*Math.sin(u*Math.PI);return['P',x,y,mix(60,40,u)]};return{...p,h:[p.h[0],p.h[1]-3],g:L(c),g2:L(1-c),...(o.tap?{a:['P',mix(146,132,Math.max(0,S(t))),mix(183,150,Math.max(0,S(t))),1]}:{})}},key:0,d:.8,sc:floor(14,176),eq:o.eq||[]});
def('166',()=>climb());def('392',()=>climb({tap:1}));def('406',()=>climb({eq:[{at:'ft',to:'ft2',s:link(BAND,3),z:'front'}]}));def('489',()=>({...climb(),d:1.3}));
def('167',()=>floorV([{h:[106,176],l:-90,a:['A',-90,-90],a2:['A',-90,-90],g:['A',-90,0,-90],g2:['A',-90,0,-90]},{h:[106,176],l:-90,a:['A',186,184],a2:['A',-90,-90],g:['A',-90,0,-90],g2:['A',-10,-6,-80]}],{key:.9}));
def('168',()=>floorV([{h:[82,144],l:80,hd:60,a:['A',90,90],a2:['A',90,90],g:['A',92,180,90],g2:['A',92,180,90]},{h:[82,144],l:80,hd:60,a:['A',-6,-8],a2:['A',90,90],g:['A',92,180,90],g2:['A',184,184,100]}],{sc:floor(14,186,187),key:.95}));
def('169 278',()=>V({k:[['T',18,14,1],['R',47,8,1]].map(a=>({...ST,a})),sc:tower(60,78),eq:[cb(60,78,'ha','front'),e('ha','grip')],key:.8}));
def('170',()=>floorV([{h:[100,176],l:-88,hd:-84,a:['A',182,180],g:['A',2,2,-70]},{h:[100,176],l:-42,hd:-30,a:['A',-28,-36],g:['A',-52,-52,-130]}],{key:.9}));def('171',()=>floorV([{h:[100,176],l:-88,hd:-84,a:['A',-80,-84],g:['A',-86,-86,-170]},{h:[100,176],l:-54,hd:-40,a:['A',-52,-62],g:['A',-86,-86,-170]}],{key:.9}));
const kick=(amp,w)=>floorV([],{f:t=>({h:[92,176],l:-84,hd:-66,a:['A',14,6],g:['A',-16-amp*S(t),-14-amp*S(t),-80],g2:['A',-16+amp*S(t),-14+amp*S(t),-80]}),key:.25,d:w});
def('173',()=>kick(11,.7));def('174',()=>kick(26,1.1));
def('175',()=>floorV([{h:[104,176],l:-90,a:['A',12,8],g:['A',-70,40,-40]},{h:[100,166],l:-112,hd:-90,a:['A',12,8],g:['A',-128,-20,-100]}],{key:.9}));
def('273',()=>floorV([{h:[92,176],l:-90,a:['A',12,8],g:['A',2,2,-70]},{h:[92,176],l:-90,a:['A',12,8],g:['A',-82,-82,-166]}],{key:.7}));
def('177',()=>V({k:[8,58].map(a=>{const s=[62,150],h=polar(s,46,-a);return{h,l:-90-a,hd:-90,g:['A',-a,-a,-a-70],a:['P',30,142,1]}}),sc:flat(24,140,166),key:.8}));
def('178',()=>add(hold(V({key:0}),{h:[100,174],l:-72,hd:-60,a:['A',200,196],g:['A',-14,-12,-80]}),{sc:floor(14,186)}));def('180',()=>add(hold(V({key:0}),{h:[92,150],l:0,a:['P',96,150,1],g:['A',0,0,-70]}),{sc:[box(84,155,24,31,RACK),...floor(50,180)]}));
M['180']=()=>add(hold(V({key:0}),{h:[92,144],l:-2,a:['P',98,150,1],g:['A',-1,-1,-70]}),{sc:[...pad([[84,157],[112,157]],PAD,6),...pad([[98,160],[98,186]],RACK,5),...floor(56,180)]});
const chop=(a,b,g,o={})=>F({k:[a,b].map((q,i)=>({h:[100,o.h?.[i]??108],l:q[2],a:['G',q[0],q[1],1],g:['P',20,182,1]})),eq:g?[e('mid',g)]:o.eq,sc:o.sc,key:.9,d:1.2});
def('176',()=>chop([140,28,6],[62,116,-10],'db'));def('184',()=>chop([140,34,6],[62,112,-10],0,{sc:tower(178,16),eq:[cb(178,16,'mid','front'),e('mid','grip')]}));def('185',()=>chop([140,116,8],[62,34,-6],0,{sc:tower(178,176),eq:[cb(178,176,'mid','front'),e('mid','grip')]}));def('412 440',()=>chop([140,78,4],[62,78,-4],0,{sc:tower(178,78),eq:[cb(178,78,'mid','front'),e('mid','grip')]}));
def('405 419 426 433 447',()=>F({k:[{h:[100,106],l:-4},{h:[100,106],l:24}].map(p=>({...p,aR:['R',18,-14,1],aL:['E',18,16,4,32]})),sc:tower(170,12),eq:[cb(170,12,'ha','front'),e('ha','grip')],key:.95}));
def('274',()=>V({k:[elbowPlank(),plank(135)].map((p,i)=>({...p,a:i?['P',146,183,1]:['P',151,182,1]})),sc:floor(14,176),key:.9}));
def('328',()=>V({k:[['P',164,176,-40],['A',-24,-22,-90]].map(g=>({h:[92,150],l:-66,hd:-60,g,g2:['P',164,176,-40],a:['P',46,182,-1]})),sc:floor(24,184),key:.9}));
def('253',()=>V({k:[{...plank(128,{A:[44,144]})},{h:[92,116],l:108,hd:90,a:['P',146,183,1],g:['P',74,142,60]}].map(p=>({...p,a:['P',146,183,1]})),sc:floor(14,176),eq:[{at:J=>[J.ft[0]-2,J.ft[1]+31,0,1],s:[circ(0,-3,17,BAND)],z:'back'}],key:.8}));
const reneg=(g,o={})=>{const p=plank(135);return V({k:[{...p,a:['P',146,178,1]},{...p,a:['R',-14,20,1]}].map(q=>({...q,a2:['P',148,178,1]})).concat(o.push?[{...plank(162),a:['P',146,178,1],a2:['P',148,178,1]}]:[]),sc:floor(14,176),eq:both(g),key:o.push?.5:.9,d:o.push?2:1.3})};
def('342 358 366 388 443 460',()=>reneg('kbx'));def('436',()=>reneg('db'));def('326',()=>reneg('db',{push:1}));
['342','358','366','388','443','460'].forEach(i=>M[i]=()=>{const m=reneg('db');m.eq=[e('ha2',kbUp(),'farhand'),e('ha',kbUp())];return m});function kbUp(){return[circ(0,8,8,TEAL,INK,1.8)]}
// ---- carries & conditioning
def('182',()=>walkG('kb'));def('183',()=>walkG('1kb'));def('283',()=>walkG('kb',{A:16,kn:34}));def('242',()=>walkG('bag',{armFix:['T',20,18,1]}));
def('199',()=>cyc(gait(RUN),{sc:tread()}));def('200',()=>cyc(gait(WALK),{sc:tread(),d:1.2}));def('201',()=>cyc(gait({...WALK,lean:10}),{sc:tread(16),d:1.2}));def('448',()=>cyc(gait({...SPRINT}),{sc:tread(16),d:.7}));def('484',()=>{const g=gait({...WALK,lean:0});return cyc(t=>g(1-t),{sc:[...pad([[48,190],[150,190]],PAD,7),...pad([[52,186],[44,96]],RACK,5),...pad([[44,96],[60,92]],RACK,4)],d:1.2})});
def('205',()=>cyc(gait(RUN),{sc:floor(40,160)}));def('230',()=>cyc(gait(SPRINT),{sc:floor(36,166),d:.7}));def('281 472',()=>cyc(gait(WALK),{sc:floor(50,150),d:1.2}));def('212',()=>cyc(gait({...WALK,A:28,kn:60,lean:10}),{sc:[...pad([[40,200],[160,176]],'#8a6f4d',5)],eq:[e('bk',[box(-20,-16,20,36,TEAL,7)],'mid')],d:1.3}));
def('427 465',()=>cyc(gait({...SPRINT,lean:24}),{sc:pad([[36,206],[166,166]],'#8a6f4d',5),d:.7}));def('226',()=>cyc(gait({A:44,kn:80,lean:0,arm:46,el:-90}),{sc:floor(50,150),d:.7}));M['226']=()=>cyc(t=>{const L=u=>{const c=Math.max(0,S(u));return['A',88-90*c,92+2*c,2]};const ar=u=>['A',90+46*S(u),4+46*S(u)];const g=L(t),g2=L(t+.5);return{h:[96,107],l:0,g,g2,a:ar(t),a2:ar(t+.5)}},{sc:floor(50,150),d:.7,key:.25});
def('399',()=>cyc(gait({...RUN,A:28,kn:74}),{sc:ladder(),d:.6}));function ladder(){return[...line([[36,190],[170,190]],BAND,3),...[44,76,108,140,164].flatMap(x=>line([[x,186],[x,194]],BAND,3))]}
const stairs=()=>[box(60,184,34,16,RACK),box(94,168,34,32,RACK),box(128,152,34,48,RACK)];
def('227',()=>V({k:[{h:[96,104],l:14,g:['P',108,162,0],g2:['P',68,176,20],a:['A',130,50],a2:['A',50,-30]},{h:[116,88],l:14,g:['P',108,162,0],g2:['P',138,146,0],a:['A',50,-30],a2:['A',130,50]}],sc:stairs(),d:.6,key:.2}));
def('235',()=>V({f:t=>{const u=(1-Co(t))/2;return{h:[90,100],l:10,g:['P',104,mix(172,146,u),0],g2:['P',100,mix(146,172,u),0],a:['A',52,-4]}},d:1.2,key:0,sc:[...pad([[136,84],[136,190]],RACK,5),...pad([[126,88],[138,84]],RACK,4),...pad([[70,190],[140,190]],PAD,6)],eq:[{at:J=>[J.ft[0],J.ft[1],0,1],s:pad([[-12,10],[24,10]],PAD,5),z:'front'},{at:J=>[J.ft2[0],J.ft2[1],0,1],s:pad([[-12,10],[24,10]],PAD,5),z:'back'}]}));
const BIKE={c:[104,158],h:[82,104],l:30,a:['P',142,96,1]};
const pedals=c=>[{at:J=>[J.ft[0],J.ft[1],0,1],s:pad([[-3,8],[11,8]],PAD,3),z:'front'}];
def('202',()=>V({f:pedal({...BIKE,l:18,a:['P',134,92,1]}),d:1,key:.05,sc:[...bikeFrame(BIKE.c,82,119,136,96),...pad([[70,187],[150,187]],RACK,5),...pad([[104,158],[104,186]],RACK,5)],eq:pedals()}));def('295',()=>V({f:pedal(BIKE),d:.7,key:.05,sc:[...wheel(140,164,20),...bikeFrame(BIKE.c,82,119,142,100),...pad([[70,187],[156,187]],RACK,5)],eq:pedals()}));
def('265',()=>V({f:pedal({...BIKE,l:44,a:['P',150,108,1]}),d:.8,key:.05,sc:[...wheel(60,166,23),...wheel(154,166,23),...pad([[60,166],[82,119],[104,160],[60,166]],RACK,3.5),...pad([[84,126],[146,122],[104,160]],RACK,3.5),...pad([[154,166],[146,122],[150,112]],RACK,3.5)],eq:pedals()}));
def('304',()=>V({f:pedal({...BIKE,l:12,a:t=>['P',128+12*S(t),88,1],a2:t=>['P',128-12*S(t),88,1]}),d:.9,key:.05,sc:[...wheel(146,160,26),...bikeFrame(BIKE.c,82,119,122,120)],eq:[...pedals(),lev(126,160,'ha','front'),lev(126,160,'ha2','back')]}));
def('240',()=>V({f:pedal({c:[148,150],r:12,h:[72,150],l:-20,a:['T',38,12,1],fo:-40}),d:1,key:.05,sc:[...seat([72,150],-20,{w:36}),...pad([[60,187],[164,187]],RACK,5),...pad([[148,150],[154,186]],RACK,5),...pad([[148,150],[150,110]],RACK,4)],eq:pedals()}));
def('204',()=>V({f:t=>{const p=u=>[96+24*Co(u),170+8*S(u)];const a=p(t),b=p(t+.5);return{h:[96,102],l:4,g:['P',...a,10*S(t)],g2:['P',...b,-10*S(t)],a:['P',126-14*Co(t),88,1],a2:['P',126+14*Co(t),88,1]}},d:1.2,key:.1,sc:[...pad([[136,70],[140,187]],RACK,5),...pad([[50,190],[150,190]],PAD,6)],eq:[{at:J=>[J.ft[0],J.ft[1],J.ft[2],1],s:pad([[-10,9],[20,9]],PAD,4),z:'front'},lev(134,150,'ha','front'),lev(134,150,'ha2','back')]}));
def('203',()=>V({k:[{h:[112,150],l:18,a:['R',48,8,1]},{h:[72,150],l:-14,a:['T',22,13,1]}].map(p=>({...p,g:['P',144,164,-24]})),sc:[...pad([[30,172],[160,172]],RACK,5),...pad([[36,174],[36,188]],RACK,4),circ(172,152,20,PAD),...pad([[164,176],[164,188]],RACK,4)],eq:[cb(160,142),e('ha','grip'),{at:J=>[J.to[0],J.to[1],0,1],s:pad([[-10,14],[10,14]],PAD,5),z:'back'}],key:.7,d:1.1}));
def('298',()=>V({k:[{h:[88,107],l:4,a:['A',-66,-62]},{h:[74,122],l:44,hd:30,a:['A',86,92]}].map(p=>({...p,g:['P',92,182,0]})),sc:[...tower(150,8),...pad([[80,190],[160,190]],PAD,5),circ(150,34,12,PAD)],eq:[cb(150,10),e('ha','grip')],key:.4,d:1}));
def('296',()=>V({f:t=>{const s=S(t);return{h:[92,112],l:6,g:['P',106,166+12*s,0],g2:['P',106,166-12*s,0],a:['P',124,54-14*s,1],a2:['P',124,54+14*s,1]}},d:1.1,key:.25,sc:[...pad([[128,16],[120,190]],RACK,6),...pad([[80,190],[150,190]],PAD,6)],eq:[e('ha','grip')]}));
def('210',()=>V({k:[{h:[62,140],l:40,g:['P',72,182,0],a:['A',140,130]},{h:[96,88],l:10,g:['P',106,146,10],a:['A',-10,-30]},{h:[124,112],l:30,g:['P',130,152,0],a:['A',40,-10]},{h:[128,78],l:2,g:['P',130,152,0],a:['A',88,80]}],sc:[box(108,159,52,29,RACK),...floor(40,170)],key:.33,d:2}));
def('211',()=>V({k:[{h:[88,107],l:-6,a:['A',-104,-112]},{h:[74,124],l:44,hd:30,a:['A',46,42]}].map(p=>({...p,g:['P',92,182,0]})),sc:[...floor(50,196),box(140,170,44,18,PAD,6)],eq:[{at:J=>[J.ha[0],J.ha[1],J.fa[2]-6,1],s:GEAR.hammer,z:'front'}],key:.12,d:.9}));
def('213',()=>V({k:[{h:[92,106],l:-3,a:['A',-86,-90]},{h:[70,136],l:52,hd:40,a:['A',66,72]}].map(p=>({...p,g:['P',92,182,0]})),sc:floor(56,150),eq:one('mb'),key:.1,d:.9}));
def('284',()=>V({k:[{...SQ.bot,l:24,a:['T',10,17,1]},{...SQ.top,l:0,a:['A',-66,-70]}],sc:[box(156,8,10,180,RACK),...floor(50,166)],eq:one('mb'),key:.95,d:1.1}));
def('218',()=>V({k:[{...SQ.bot,l:26,a:['T',3,13,-1]},{...SQ.top,l:0,a:['T',3,13,-1]},{...SQ.top,l:0,a:['R',4,-48,1]}],eq:bar(),key:.08,d:2}));M['218']=()=>V({k:[{...SQ.bot,l:26,a:['A',20,-140]},{...SQ.top,l:0,a:['A',-20,-130]},{...SQ.top,l:0,a:['A',-84,-90]}],eq:bar(),key:.08,d:2});
def('263',()=>V({k:[{...HG.dead[0],a:['A',98,94]},{...HG.dead[1],l:4,a:['A',60,-130]},{...HG.dead[1],a:['A',-84,-90]}].map(p=>({...p,hd:0,g:['P',92,182,0]})),eq:bar(),key:.95,d:2.2}));
def('305',()=>V({k:[{h:[68,122],l:58,hd:30,a:['A',118,122]},{h:[92,107],l:0,a:['A',-20,-60]},{h:[92,107],l:0,a:['A',-88,-90]}].map(p=>({...p,a2:['A',100,60],g:['P',92,182,0]})),eq:one('kb'),key:.95,d:1.8}));
def('254',()=>V({k:[{h:[68,122],l:58,hd:30,a:['A',118,122]},{h:[92,107],l:0,a:['A',70,-70]}].map(p=>({...p,a2:['A',100,60],g:['P',92,182,0]})),eq:one('kb'),key:.95,d:1.3}));
def('279 260',()=>V({k:[{...plank(162),a:['P',146,178,1]},{h:[70,136],l:66,hd:40,a:['P',122,174,1],g:['P',96,182,0]},{h:[92,107],l:0,a:['A',-86,-90],g:['P',92,182,0]}],sc:floor(14,170),eq:both('db'),key:1,d:2.4}));M['260']=()=>{const m=M['279']();m.key=0;m.k[0]={...plank(135),a:['P',146,178,1]};return m};
def('221',()=>V({k:[{h:[92,98],l:0,a:['A',-84,-88],g:['P',92,174,24]},{h:[70,140],l:60,hd:40,a:['P',118,183,1],g:['P',92,182,10]},plank(135),plank(163)],sc:floor(14,176),key:.62,d:2.8}));
def('306',()=>V({f:t=>{const s=S(t),u=q=>Math.max(0,q)*7;return{h:[76,126],l:78,hd:56,a:['P',134+12*s,182-u(Co(t)),1],a2:['P',134-12*s,182-u(-Co(t)),1],g:['P',62-12*s,178-u(-Co(t)),40],g2:['P',62+12*s,178-u(Co(t)),40]}},d:1.1,key:.1,sc:floor(24,166)}));
def('302',()=>F({k:[{h:[100,107],a:['A',10,6],g:['P',9,182,1]},{h:[100,110],a:['A',152,160],g:['P',34,180,1]}],sc:floor(44,156),key:1,d:.6}));
const skate=(d=1,w=30)=>F({k:[1,-1].map(s=>({h:[100+s*w,118],l:s*12,aR:s>0?['A',50,40]:['E',10,20,-14,26],aL:s>0?['E',10,20,-14,26]:['A',50,40],gR:s>0?['G',100+s*(w+12),182,1]:['G',100-w+34,172,1],gL:s>0?['G',100+w-34,172,1]:['G',100-w-12,182,1]})),sc:floor(20,180),key:1,d});
def('248',()=>skate(.9));def('413 420 434',()=>skate(.7));
const shuffle=(sc)=>F({k:[14,34].map((w,i)=>({h:[100+(i?6:-6),122],a:['E',14,18,2,14],g:['P',w,182,1]})).map((p,i)=>({...p,gR:['G',i?146:118,182,1],gL:['G',i?74:82,182,1]})),sc,key:.9,d:.5});
def('275',()=>shuffle(floor(40,170)));def('455',()=>shuffle(ladder()));
def('441',()=>cyc(gait({...RUN,lean:16}),{sc:[...floor(30,172),...[40,160].flatMap(x=>[Object.assign([`M${x-8} 188L${x-1.5} 168H${x+1.5}L${x+8} 188Z`,'#f28c28',INK,1.6],{bb:[x-8,168,x+8,188]})])],d:.75}));
def('241',()=>V({k:[{h:[92,108],l:2,g:['A',84,120,20],a:['A',70,-60]},{h:[90,107],l:-22,g:['A',-8,-6,-80],a:['A',80,-40]}].map(p=>({...p,hd:0,g2:['P',92,182,0],a2:['A',50,-70]})),sc:[...floor(50,180),...line([[168,10],[168,40]],BAR,3),box(154,40,28,86,TEAL,9)],key:.95,d:.8}));
def('228',()=>F({k:[{h:[100,120],aR:['G',100,28,1],aL:['G',100,52,1],g:['E',12,18,2,46]},{h:[100,104],aR:['G',100,52,1],aL:['G',100,28,1],g:['E',16,8,2,30]}],sc:pad([[100,4],[100,196]],ROPE,4),key:.3,d:1.2}));
def('303',()=>V({f:t=>({h:[92,120],l:86,hd:74,a:['A',-t*360,-t*360+8],a2:['A',-t*360-180,-t*360-172],g:['A',178+9*S(t*3),182+11*S(t*3),120],g2:['A',178-9*S(t*3),182-11*S(t*3),120]}),d:1.8,key:.05,fg:[Object.assign(['M10 132q10-6 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0',0,TEAL,3],{bb:[10,126,190,138]})]}));
def('289',()=>V({k:[{h:[108,176],l:-90,a:['A',-90,-90],a2:['A',20,10],g:['P',140,182,0],g2:['A',2,2,-70]},{h:[104,174],l:-36,a:['A',-90,-90],a2:['P',62,182,1],g:['P',138,182,0],g2:['A',4,4,-70]},{h:[100,142],l:-30,a:['A',-90,-90],a2:['P',60,182,1],g:['P',136,182,0],g2:['A',10,20,-60]},{h:[98,142],l:-14,a:['A',-90,-90],a2:['P',62,178,1],g:['P',130,182,0],g2:['A',12,158,70]},{h:[94,144],l:0,a:['A',-90,-90],a2:['A',100,80],g:['P',122,182,0],g2:['A',100,176,80]},{h:[92,107],l:0,a:['A',-90,-90],a2:['A',94,84],g:['P',92,182,0],g2:['P',88,182,0]}],sc:floor(30,170),eq:one('kb'),key:.8,d:4.5}));
def('264 469',()=>V({k:[{h:[88,110],l:76,hd:45,a:['X',116],g2:['A',170,174,70]},{h:[94,107],l:2,hd:0,a:['X',100],g2:['A',96,100,8]}].map(p=>({...p,g:['P',95,182,0]})),eq:one('db'),key:.12}));M['264']=()=>{const m=M['469']();m.eq=one('kb');return m};
export{M};
