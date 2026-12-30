/* Portolan: draws a map file and lets people read it. Used by the builder and by the reader page.
   The page sets EDIT (true in the builder) before loading this file. */
const $=i=>document.getElementById(i),NS='http://www.w3.org/2000/svg',FONT='"Hanken Grotesk",Arial,sans-serif',GAP=5,LH=17,WRAP=128,SR=LH*1.5,IR=LH*.375,IS=15;
const HUES=['#2F80ED','#E8590C','#12A37A','#8B5CF6','#D9A400','#E0447C','#7F9A2B','#1BA9C4','#A0683A'];
const SHAPES=['circle','triangle','diamond','square','hexagon','pentagon','octagon'],KNOWN={root:'hexagon',category:'square',concept:'circle',mechanism:'triangle','alloy family':'diamond',parameter:'pentagon',method:'octagon'};
let M=null,G=[],R=[],sel=-1,pick=null,V={k:1,x:0,y:0},busy=false;
const el=(n,a,p)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);p&&p.append(e);return e};
const h=(n,t,p,c)=>{const e=document.createElement(n);if(t!=null)e.textContent=t;if(c)e.className=c;p&&p.append(e);return e};
const uniq=a=>[...new Set(a.filter(Boolean))];

/* Label borders: thicken the letters, close small gaps, trace the edge */
const ruler=document.createElement('canvas').getContext('2d'),cache={};
const w=(s,b)=>{ruler.font=`${b?700:500} 14px ${FONT}`;return ruler.measureText(s).width};
function wrap(t,b,max){const o=[];let c='';for(const q of t.match(/\([^)]*\)\S*|\S+/g).flatMap(q=>q[0]=='('&&w(q,b)>max?q.split(/\s+/):[q])){const n=c?c+' '+q:q;if(c&&w(n,b)>max){o.push(c);c=q}else c=n}o.push(c);return o}
function simplify(p,e){const f=(a,b)=>{let k=-1,d=e;const A=p[a],B=p[b%p.length],l=Math.hypot(B[0]-A[0],B[1]-A[1])||1;for(let i=a+1;i<b;i++){const v=Math.abs((B[0]-A[0])*(A[1]-p[i][1])-(A[0]-p[i][0])*(B[1]-A[1]))/l;if(v>d){d=v;k=i}}return k<0?[A]:[...f(a,k),...f(k,b)]};
 let q=0,v=0;p.forEach((z,i)=>{const d=Math.hypot(z[0]-p[0][0],z[1]-p[0][1]);if(d>v){v=d;q=i}});return[...f(0,q),...f(q,p.length)]}
function border(lines,b){
 const key=b+lines.join('\n');if(cache[key])return cache[key];
 const cl=5,m=Math.ceil((GAP+cl+3)*2),W=Math.ceil(Math.max(...lines.map(s=>w(s,b)))*2)+2*m,H=lines.length*LH*2+2*m+8,cv=document.createElement('canvas');cv.width=W;cv.height=H;
 const x=cv.getContext('2d',{willReadFrequently:true});x.font=`${b?700:500} 28px ${FONT}`;x.lineJoin='round';x.lineWidth=(GAP+cl)*4;lines.forEach((s,i)=>{x.strokeText(s,m,m+i*LH*2+27);x.fillText(s,m,m+i*LH*2+27)});
 const D=x.getImageData(0,0,W,H).data,out=new Uint8Array(W*H),st=[0];out[0]=1;
 while(st.length){const c=st.pop(),cx=c%W;for(const n of[cx?c-1:-1,cx<W-1?c+1:-1,c-W,c+W])if(n>=0&&n<W*H&&!out[n]&&D[n*4+3]<128){out[n]=1;st.push(n)}}
 const er=out.slice(),r=cl*2;for(let j=1;j<H-1;j++)for(let i=1;i<W-1;i++){const c=j*W+i;if(out[c]&&(!out[c-1]||!out[c+1]||!out[c-W]||!out[c+W]))for(let v=-r;v<=r;v++)for(let a=-r;a<=r;a++)if(a*a+v*v<=r*r&&i+a>=0&&i+a<W&&j+v>=0&&j+v<H)er[(j+v)*W+i+a]=1}
 const on=(i,j)=>i>=0&&j>=0&&i<W&&j<H&&!er[j*W+i],seen=new Set();let best=[];
 for(let j=0;j<H;j++)for(let i=0;i<W;i++)if(on(i,j)&&!on(i,j-1)&&!seen.has(j*W+i)){let X=i,Y=j,d=0;const p=[];
  do{if(!d)seen.add(Y*W+X);p.push([X,Y]);const[a,c]=[[1,0],[0,1],[-1,0],[0,-1]][d];X+=a;Y+=c;const l=[[X,Y-1],[X,Y],[X-1,Y],[X-1,Y-1]][d],q=[[X,Y],[X-1,Y],[X-1,Y-1],[X,Y-1]][d];if(on(...l))d=(d+3)%4;else if(!on(...q))d=(d+1)%4}while(X!=i||Y!=j||d);
  if(p.length>best.length)best=p}
 return cache[key]=simplify(best,1.5).map(p=>[(p[0]-m)/2,(p[1]-m)/2])}

/* Element geometry, relative to its centre */
const poly=(n,r,a)=>Array.from({length:n},(_,i)=>[r*Math.cos(a+i*2*Math.PI/n),r*Math.sin(a+i*2*Math.PI/n)]);
const RAW={triangle:[[0,-1.12],[1.2,.92],[-1.2,.92]],diamond:poly(4,1,0),square:[[-1,-1],[1,-1],[1,1],[-1,1]],hexagon:poly(6,1,0),pentagon:poly(5,1,-Math.PI/2),octagon:poly(8,1,Math.PI/8)};
/* every shape is 2r high and centred on 0,0 */
const UNIT=Object.fromEntries(Object.entries(RAW).map(([k,p])=>{const y=p.map(q=>q[1]),a=Math.min(...y),b=Math.max(...y),f=2/(b-a);return[k,p.map(q=>[q[0]*f,(q[1]-(a+b)/2)*f])]}));
const pts=(s,r)=>UNIT[s]?.map(p=>[p[0]*r,p[1]*r]);
/* the shape is three text lines high; the label starts at its centre; numbered tag icons sit above the label */
function geometry(d){const s=M.shapeOf[d.shape]||'circle',root=/^root$/i.test(d.shape),b=root||/^category$/i.test(d.shape),l=wrap(d.label,b,root?176:WRAP),r=SR;
 const lx=0,ly=-l.length*LH/2,L=border(l,b).map(p=>[p[0]+lx,p[1]+ly]),q=s=='circle'?[[-r,-r],[r,r]]:pts(s,r),tags=M.tags.map((t,i)=>i).filter(i=>d.tags.includes(M.tags[i])),iy=ly-9.5;
 const X=[...L,...q].map(p=>p[0]),Y=[...L,...q].map(p=>p[1]);if(tags.length){X.push(lx+tags.length*IS);Y.push(iy-IR-1)}const x0=Math.min(...X),x1=Math.max(...X),y0=Math.min(...Y),y1=Math.max(...Y),ox=-(x0+x1)/2,oy=-(y0+y1)/2;
 const P=L.map(p=>[p[0]+ox,p[1]+oy]),lb=[Math.min(...P.map(p=>p[0])),Math.min(...P.map(p=>p[1])),Math.max(...P.map(p=>p[0])),Math.max(...P.map(p=>p[1]))],sw=Math.max(...q.map(p=>p[0]));
 return{s,b,l,r,cx:ox,cy:oy,lx:lx+ox,ly:ly+oy,P,tags,ix:lx+ox+IR+1,iy:iy+oy,mid:lb[2]-ox>80?(lb[2]-ox)*.55:0,box:[x0+ox,y0+oy,x1+ox,y1+oy],shape:[ox-sw,oy-r,ox+sw,oy+r],parts:[lb,...(tags.length?[[lx+ox,iy+oy-IR,lx+ox+tags.length*IS-2,iy+oy+IR]]:[])]}}

const hits=(ax,ay,bx,by,l,t,r,b)=>{let a=0,z=1;const dx=bx-ax,dy=by-ay;for(const[p,q]of[[-dx,ax-l],[dx,r-ax],[-dy,ay-t],[dy,b-ay]]){if(!p){if(q<0)return false}else{const u=q/p;if(p<0){if(u>a)a=u}else if(u<z)z=u;if(a>z)return false}}return true};
const cross=(a,b,c,d,e,f,g,i)=>{const o=(x,y,u,v,p,q)=>(u-x)*(q-y)-(v-y)*(p-x);return o(a,b,c,d,e,f)*o(a,b,c,d,g,i)<0&&o(e,f,g,i,a,b)*o(e,f,g,i,c,d)<0};
/* Lines: only horizontal, vertical and 45-degree pieces. Each one runs from the centre of a shape to the centre of a shape,
   and picks the way that avoids other elements. o and i: how far a line must run to clear its own element [sideways, up or down] */
function ways(x,y,X,Y,full,o,i){const dx=X-x,dy=Y-y,ax=Math.abs(dx),ay=Math.abs(dy),sx=Math.sign(dx)||1,sy=Math.sign(dy)||1,m=Math.min(ax,ay),O=[],add=(c,...p)=>O.push([c,[[x,y],...p,[X,Y]]]);
 if(ax<.6||ay<.6||Math.abs(ax-ay)<.6)add(0);const cuts=(f,a,b)=>[...(a+b<=f?[a/f,1-b/f,(a+f-b)/2/f]:[.5]),...(full?[.3,.7]:[])];
 if(ax>ay){const f=ax-ay;add(8,[X-sx*ay,y]);add(9,[x+sx*ay,Y]);for(const t of cuts(f,o[0],i[0]))add(12,[x+sx*f*t,y],[x+sx*(f*t+ay),Y]);if(full)add(16,[x+sx*ay/2,y+dy/2],[X-sx*ay/2,y+dy/2])}
 else{const f=ay-ax;add(8,[x,Y-sy*ax]);add(9,[X,y+sy*ax]);for(const t of cuts(f,o[1],i[1]))add(12,[x,y+sy*f*t],[X,y+sy*(f*t+ax)]);if(full)add(16,[x+dx/2,y+sy*ax/2],[x+dx/2,Y-sy*ax/2])}
 add(16,[X,y]);add(17,[x,Y]);
 if(full){for(const t of[.5,.25,.75]){add(22,[x+dx*t,y],[x+dx*t,Y]);add(22,[x,y+dy*t],[X,y+dy*t])}
  /* a lane beside the straight way, reached by diagonals or by square corners */
  for(const g of[34,60,95,140,200])for(const s of[1,-1]){const ly=(s>0?Math.max(y,Y):Math.min(y,Y))+s*g,a=Math.abs(ly-y),b=Math.abs(ly-Y);if(a+b<=ax)add(20+g*.2,[x+sx*a,ly],[X-sx*b,ly]);else add(34+g*.2,[x,ly],[X,ly]);
   const lx=(s>0?Math.max(x,X):Math.min(x,X))+s*g,c=Math.abs(lx-x),d=Math.abs(lx-X);if(c+d<=ay)add(20+g*.2,[lx,y+sy*c],[lx,Y-sy*d]);else add(34+g*.2,[lx,y],[lx,Y])}}
 return O}
const segs=p=>{const o=[];for(let i=1;i<p.length;i++)if(p[i][0]!=p[i-1][0]||p[i][1]!=p[i-1][1])o.push([p[i-1][0],p[i-1][1],p[i][0],p[i][1]]);return o};
let COST=[],last1=0;
function route(full,only,light){let sum=0;COST=[];const E=M.elements,C=M.connections,all=[],own=[];E.forEach((e,i)=>{own[i]=[G[i].shape,...G[i].parts].map(b=>[e.x+b[0]-3,e.y+b[1]-3,e.x+b[2]+3,e.y+b[3]+3]);own[i].forEach(b=>all.push([i,...b]))});
 const x0=Math.min(...all.map(b=>b[1]))-14,y0=Math.min(...all.map(b=>b[2]))-14,x1=Math.max(...all.map(b=>b[3]))+14,y1=Math.max(...all.map(b=>b[4]))+14,at=(q,i,m)=>own[i].some(b=>q[0]>b[0]-m&&q[0]<b[2]+m&&q[1]>b[1]-m&&q[1]<b[3]+m),done=[],out=[];
 const one=([a,b,,sec])=>{const A=E[a],B=E[b],g=G[a],h=G[b],O=[];const x=A.x+g.cx,y=A.y+g.cy,X=B.x+h.cx,Y=B.y+h.cy,clear=(q,sx,sy,m)=>{const b=[q.shape,...q.parts];return[(sx>0?Math.max(...b.map(v=>v[2]))-q.cx:q.cx-Math.min(...b.map(v=>v[0])))+m,(sy>0?Math.max(...b.map(v=>v[3]))-q.cy:q.cy-Math.min(...b.map(v=>v[1])))+m]};
  for(const[c1,p]of ways(x,y,X,Y,full,clear(g,X-x,Y-y,9),clear(h,x-X,y-Y,20))){let c=c1,len=0;const e=p.length-1;for(let i=1;i<=e;i++){const q=p[i],o=p[i-1];if(q[0]<x0||q[0]>x1||q[1]<y0||q[1]>y1)c+=400;const l=Math.hypot(q[0]-o[0],q[1]-o[1]);len+=l;if(l<34&&e>1)c+=14;
     /* past its first piece a line stays clear of the element it left, and before its last piece of the one it goes to */
     if(i>1&&own[a].some(b=>hits(...o,...q,...b)))c+=320;if(i<e&&own[b].some(b=>hits(...o,...q,...b)))c+=320}
    c=c*(sec?1:1.7)+(len-Math.hypot(X-x,Y-y))*.1;if(e>1&&at(p[e-1],b,13)&&!at(p[e-1],b,0))c+=60;O.push([c,p])}
  O.sort((u,v)=>u[0]-v[0]);const near=all.filter(o=>o[0]!=a&&o[0]!=b),X3=sec?2:6,X7=sec?3:14;let bs=1e9,best=null;
  for(const[c0,p]of O){if(c0>=bs)break;let s=c0;const S=segs(p);for(const g of S){const gx=g[0],gy=g[1],hx=g[2],hy=g[3],L0=gx<hx?gx:hx,L1=gx<hx?hx:gx,T0=gy<hy?gy:hy,T1=gy<hy?hy:gy;for(let v=0;v<near.length&&s<bs;v++){const o=near[v];if(o[1]<L1&&o[3]>L0&&o[2]<T1&&o[4]>T0&&hits(gx,gy,hx,hy,o[1],o[2],o[3],o[4]))s+=110}
    if(s>=bs)break;for(let k=0;k<done.length;k++){const d=done[k];if(d[6]>L1+7||d[7]<L0-7||d[8]>T1+7||d[9]<T0-7)continue;if(cross(gx,gy,hx,hy,d[0],d[1],d[2],d[3])){s+=d[4]==a||d[5]==b?X3:X7;if(s>=bs)break}else{const l=Math.hypot(g[2]-g[0],g[3]-g[1]),L=Math.hypot(d[2]-d[0],d[3]-d[1]);if(l>12&&L>12){const ux=(g[2]-g[0])/l,uy=(g[3]-g[1])/l;if(Math.abs(ux*(d[3]-d[1])-uy*(d[2]-d[0]))<.05*L&&Math.abs(ux*(d[1]-g[1])-uy*(d[0]-g[0]))<7){const u=(d[0]-g[0])*ux+(d[1]-g[1])*uy,w=(d[2]-g[0])*ux+(d[3]-g[1])*uy;if(Math.min(l,Math.max(u,w))-Math.max(0,Math.min(u,w))>30)s+=d[4]==a?2:d[5]==b?16:48}}}}}
   if(s<bs){bs=s;best=p}}
  bs*=sec?.13:1;sum+=bs;last1=bs;return best},keep=(p,c)=>{for(const g of segs(p))done.push([...g,c[0],c[1],Math.min(g[0],g[2]),Math.max(g[0],g[2]),Math.min(g[1],g[3]),Math.max(g[1],g[3])])};
 /* while an element is dragged, only its own lines are drawn anew */
 if(only>=0&&R.length==C.length){C.forEach((c,i)=>{out[i]=R[i];if(c[0]!=only&&c[1]!=only)keep(R[i],c)});C.forEach((c,i)=>{if(c[0]==only||c[1]==only)out[i]=one(c)});R=out;return 0}
 for(const p of light?[0]:[0,1])C.forEach((c,i)=>{if((c[3]||0)==p){keep(out[i]=one(c),c);COST[i]=last1}});
 /* second look: each line again, now that all the others are known (primary lines ignore secondary ones) */
 if(full)for(let k=0;k<2;k++)C.forEach((c,i)=>{if(k&&c[3])return;done.length=0;out.forEach((o,j)=>{if(j!=i&&(c[3]||!C[j][3]))keep(o,C[j])});out[i]=one(c)});
 R=out;return sum}
const inside=(x,y,p)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++)if((p[i][1]>y)!=(p[j][1]>y)&&x<(p[j][0]-p[i][0])*(y-p[i][1])/(p[j][1]-p[i][1])+p[i][0])c=!c;return c};
function trim(P,a,b){const I=(x,y,i)=>{const e=M.elements[i],u=x-e.x-G[i].cx,z=y-e.y-G[i].cy;return(G[i].s=='circle'?Math.hypot(u,z)<G[i].r+5:inside(u,z,pts(G[i].s,G[i].r+6)))||G[i].parts.some(q=>x>e.x+q[0]-2&&x<e.x+q[2]+2&&y>e.y+q[1]-2&&y<e.y+q[3]+2)},Q=[];
 for(let s=0;s<P.length-1;s++){const[p,q]=[P[s],P[s+1]],n=Math.max(1,Math.ceil(Math.hypot(q[0]-p[0],q[1]-p[1])/2));for(let j=0;j<n;j++)Q.push([p[0]+(q[0]-p[0])*j/n,p[1]+(q[1]-p[1])*j/n,s])}
 let i=Q.length-1;while(i>=0&&!I(Q[i][0],Q[i][1],a))i--;let s=i+1,e=s;while(e<Q.length&&!I(Q[e][0],Q[e][1],b))e++;const k=Q.slice(s,e);if(k.length<3)return null;
 const f=k[0],l=k[k.length-1],o=[f];for(let j=f[2]+1;j<=l[2];j++)o.push(P[j]);o.push(l);return o.filter((q,j)=>!j||j==o.length-1||Math.hypot(q[0]-o[j-1][0],q[1]-o[j-1][1])>1)}
const colOf=e=>M.colorOf[e.color]||'var(--line)';
function drawEdges(only=-1){noteSum=0;route(true,only);$('E').replaceChildren(...M.connections.map(([a,b,d,s,t],i)=>{const g=el('g',{class:'e'+(s?' sec':'')}),p=trim(R[i],a,b);if(!p)return g;const c=colOf(M.elements[a]);g.style.color=c;
  const S=(p,q)=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1])||1,k=Math.min(5,l/2)/l;return[p[0]+(q[0]-p[0])*k,p[1]+(q[1]-p[1])*k]},L=p.map(q=>[q[0],q[1]]);if(d!='undirected')L[L.length-1]=S(p[p.length-1],p[p.length-2]);if(d=='mutual')L[0]=S(p[0],p[1]);
  el('path',{d:'M'+L.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join('L'),stroke:'currentColor'},g);
  const tip=(q,o)=>{const t=Math.atan2(q[1]-o[1],q[0]-o[0]),z=u=>`${(q[0]-8*Math.cos(t+u)).toFixed(1)},${(q[1]-8*Math.sin(t+u)).toFixed(1)}`;el('polygon',{points:`${q[0].toFixed(1)},${q[1].toFixed(1)} ${z(.42)} ${z(-.42)}`,fill:'currentColor'},g)};
  if(d!='undirected')tip(p[p.length-1],p[p.length-2]);if(d=='mutual')tip(p[0],p[1]);if(t)note(g,t,p,i);return g}));mark()}
/* the few connections with a label carry it on the line, where it covers the least */
let noteSum=0;
function note(g,t,p,me){const W=w(t)*.86,E=M.elements;const ln=s=>Math.hypot(p[s+1][0]-p[s][0],p[s+1][1]-p[s][1]),top=Math.max(...p.slice(1).map((_,s)=>ln(s)));let best,bs=1e9;for(let s=0;s<p.length-1;s++)if(ln(s)>=Math.min(24,top))for(let k=.12;k<.9;k+=.06){const x=p[s][0]+(p[s+1][0]-p[s][0])*k,y=p[s][1]+(p[s+1][1]-p[s][1])*k,b=[x-W/2-4,y-9,x+W/2+4,y+9];let c=Math.abs(k-.5)*4;E.forEach((e,i)=>{const o=G[i].box;if(b[0]<e.x+o[2]+2&&b[2]>e.x+o[0]-2&&b[1]<e.y+o[3]+2&&b[3]>e.y+o[1]-2)c+=100});R.forEach((r,i)=>{if(i!=me)for(let q=0;q<r.length-1;q++)if(hits(...r[q],...r[q+1],...b))c+=40});if(c<bs){bs=c;best=[x,y]}}
 noteSum+=bs;if(best)el('text',{class:'note',x:best[0],y:best[1]+4,'text-anchor':'middle'},g).textContent=t}
const shapeEl=(s,r,c,p,o=.26)=>{const a={fill:c,'fill-opacity':o,stroke:c,'stroke-width':1.8,'stroke-linejoin':'round'};return s=='circle'?el('circle',{r,...a},p):el('polygon',{points:pts(s,r).map(q=>q.map(v=>v.toFixed(1))).join(' '),...a},p)};
const chip=(i,x,y,r,p)=>{const g=el('g',{class:'tg','data-t':i},p);el('circle',{class:'hit',cx:x,cy:y,r:r+1.2},g);el('circle',{cx:x,cy:y,r},g);el('text',{x,y:y+r*.53,'text-anchor':'middle',style:`font-size:${(r*1.5).toFixed(1)}px`},g).textContent=i+1;return g};
function drawNodes(){$('N').replaceChildren(...M.elements.map((d,i)=>{const g=G[i],T=d.tags.filter(t=>M.tags.includes(t)),n=el('g',{class:'n'+(g.b?' big':''),tabindex:0,role:'button','aria-label':[d.label,d.color,d.shape,...T].filter(Boolean).join(', '),transform:`translate(${d.x} ${d.y})`}),P=g.P.map(p=>p.map(v=>v.toFixed(1))).join(' '),at=`translate(${g.cx} ${g.cy})`;
  const words=(c,p)=>g.l.forEach((q,j)=>el('text',{class:c,x:g.lx,y:g.ly+j*LH+13.5},p).textContent=q);
  /* lines pass behind the label; the shape fades out around the letters */
  el('polygon',{class:'mk',points:P},n);shapeEl(g.s,g.r,colOf(d),n,.42).setAttribute('transform',at);
  const cp=el('clipPath',{id:'clip'+i},n);(g.s=='circle'?el('circle',{r:g.r+1.5},cp):el('polygon',{points:pts(g.s,g.r+2.5).map(q=>q.map(v=>v.toFixed(1))).join(' ')},cp)).setAttribute('transform',at);
  const f=el('g',{'clip-path':`url(#clip${i})`,'aria-hidden':true},n);for(const c of['f1','f2'])words(c,f);
  el('polygon',{class:'bd',points:P},n);words('',n);g.tags.forEach((t,j)=>{el('title',{},chip(t,g.ix+j*IS,g.iy,IR,n)).textContent=M.tags[t]});n.dataset.i=i;return n}))}

/* Legends */
const sec=()=>M.connections.filter(c=>c[3]).length;
function more(on){$('map').classList.toggle('all',on);$('more').setAttribute('aria-pressed',on);$('more').textContent=`${on?'Hide':'Show'} secondary`;$('more').hidden=!sec()}
const same=()=>M.elements.every(e=>e.color==e.shape);
function icon(k,v){const s=el('svg',{width:20,height:20,viewBox:'-12 -12 24 24','aria-hidden':true});if(k=='tag')chip(M.tags.indexOf(v),0,0,9,s);else if(k=='shape')shapeEl(M.shapeOf[v],9,'var(--ink)',s,.12);else if(same())shapeEl(M.shapeOf[v],9,M.colorOf[v],s,.42);else el('rect',{x:-9,y:-9,width:18,height:18,rx:3,fill:M.colorOf[v],'fill-opacity':.4,stroke:M.colorOf[v],'stroke-width':2},s);return s}
function legend(){const key=(box,vals,kind)=>{$(box).replaceChildren(...vals.map(v=>{const b=h('button');b.setAttribute('aria-pressed',false);b.append(icon(kind,v),v);b.onclick=()=>filter(kind,v);b.dataset.v=v;return b}));$(box).parentNode.hidden=!vals.length},one=same();
 $('kc').parentNode.querySelector('h2').textContent=one?'Type':'Color';key('kc',M.colors,'color');key('ks',one?[]:M.shapes,'shape');$('kl').hidden=!sec();key('guide',M.tags,'tag')}
const press=()=>document.querySelectorAll('.keys button').forEach(b=>b.setAttribute('aria-pressed',!!pick&&b.dataset.v==pick.v&&b.parentNode.id=={color:'kc',shape:'ks',tag:'guide'}[pick.k]));
function filter(k,v){pick=pick&&pick.k==k&&pick.v==v?null:{k,v};if(sel>=0)closeInfo();press();mark()}
function mark(){const E=M.elements,N=$('N').children,L=$('E').children,near=new Set([sel]);M.connections.forEach(c=>{if(c[0]==sel)near.add(c[1]);if(c[1]==sel)near.add(c[0])});
 const ok=i=>sel>=0?near.has(i):!pick||(pick.k=='tag'?E[i].tags.includes(pick.v):E[i][pick.k]==pick.v);for(let i=0;i<N.length;i++){N[i].classList.toggle('fade',!ok(i));N[i].classList.toggle('sel',i==sel)}
 M.connections.forEach((c,i)=>{const hot=sel>=0&&(c[0]==sel||c[1]==sel);L[i]?.classList.toggle('hot',hot);L[i]?.classList.toggle('fade',sel>=0?!hot:!!pick&&!(ok(c[0])&&ok(c[1])))})}

function show(i){sel=i;pick=null;press();const d=M.elements[i],b=$('body');b.replaceChildren();h('h2',d.label,b);
 text(d.description,b);
 for(const[t,f]of[['Leads to',c=>c[0]==i&&c[2]=='directed'?c[1]:-1],['Comes from',c=>c[1]==i&&c[2]=='directed'?c[0]:-1],['Linked with',c=>c[2]=='directed'?-1:c[0]==i?c[1]:c[1]==i?c[0]:-1]]){const l=[0,1].flatMap(p=>M.connections.filter(c=>(c[3]||0)==p).map(c=>[f(c),c[4]])).filter(x=>x[0]>=0);if(l.length){h('h3',t,b);const u=h('ul',null,b);l.forEach(([x,t])=>{const li=h('li',null,u);h('button',M.elements[x].label,li).onclick=()=>show(x);if(t)h('span',' '+t,li,'meta')})}}
 /* what kind of element it is; a click highlights all others of that kind */
 const kinds=(t,l)=>{if(!l.length)return;h('h3',t,b);const u=h('ul',null,b,'kinds');l.forEach(([k,v])=>{const q=h('button',null,h('li',null,u));q.append(icon(k,v),v);q.onclick=()=>filter(k,v)})};
 const ty=[...(d.color?[['color',d.color]]:[]),...(d.shape&&d.shape!=d.color?[['shape',d.shape]]:[])];kinds(ty.length>1?'Types':'Type',ty);const tg=M.tags.filter(t=>d.tags.includes(t));kinds(tg.length>1?'Tags':'Tag',tg.map(t=>['tag',t]));
 $('info').hidden=false;$('info').scrollTop=0;mark();frame()}
/* keep the element and its neighbours in the part of the map that the panel leaves free */
function frame(){const s=$('map').getBoundingClientRect(),side=innerWidth>640,I0=$('info').getBoundingClientRect(),vw=side?s.width-I0.width:s.width,vh=side?s.height:s.height-I0.height;home||={...V};const I=[...new Set([sel,...M.connections.filter(c=>c[0]==sel||c[1]==sel).flatMap(c=>[c[0],c[1]])])],q=(a,n)=>I.map(i=>M.elements[i][a]+G[i].box[n]),L=Math.min(...q('x',0)),R=Math.max(...q('x',2)),T=Math.min(...q('y',1)),B=Math.max(...q('y',3)),m=18;
 const k=Math.min(home.k,(vw-2*m)/(R-L),(vh-2*m)/(B-T));let x=(L+R)/2*V.k+V.x,y=(T+B)/2*V.k+V.y;V.k=k;const fitIn=(c,h,max)=>Math.min(max-m-h,Math.max(m+h,c));x=fitIn(x,(R-L)/2*k,vw);y=fitIn(y,(B-T)/2*k,vh);V.x=x-(L+R)/2*k;V.y=y-(T+B)/2*k;view()}
function closeInfo(){sel=-1;$('info').hidden=true;if(home){V={...home};home=null;view()}mark()}

/* View, dragging, zoom */
const view=()=>$('view').setAttribute('transform',`translate(${V.x} ${V.y}) scale(${V.k})`);
function fit(){home=null;const s=$('map').getBoundingClientRect(),E=M.elements,X0=Math.min(...E.map((e,i)=>e.x+G[i].box[0])),X1=Math.max(...E.map((e,i)=>e.x+G[i].box[2])),Y0=Math.min(...E.map((e,i)=>e.y+G[i].box[1])),Y1=Math.max(...E.map((e,i)=>e.y+G[i].box[3]));V.k=Math.min((s.width-34)/(X1-X0),(s.height-34)/(Y1-Y0),1.6);V.x=s.width/2-(X0+X1)/2*V.k;V.y=s.height/2-(Y0+Y1)/2*V.k;view()}
function zoom(f,x,y){home=null;const s=$('map').getBoundingClientRect();x??=s.width/2;y??=s.height/2;const k=Math.min(4,Math.max(.15,V.k*f));V.x=x-(x-V.x)*k/V.k;V.y=y-(y-V.y)*k/V.k;V.k=k;view()}
let wheelZooms=()=>true; /* the reader narrows this, so that an article can still be scrolled */
/* while dragging, line up with a connected element once close, so that the line between them runs straight */
function line(i){const d=M.elements[i],g=G[i];let bx=7,by=7,X=d.x,Y=d.y;M.connections.forEach(c=>{const o=c[0]==i?c[1]:c[1]==i?c[0]:-1;if(o<0||o==i)return;const e=M.elements[o],x=e.x+G[o].cx-g.cx,y=e.y+G[o].cy-g.cy;if(Math.abs(x-d.x)<bx){bx=Math.abs(x-d.x);X=x}if(Math.abs(y-d.y)<by){by=Math.abs(y-d.y);Y=y}});d.x=X;d.y=Y}
const P=new Map();let drag=null,raf=0,home=null;
$('map').addEventListener('pointerdown',e=>{const r=$('map').getBoundingClientRect();$('map').setPointerCapture(e.pointerId);P.set(e.pointerId,[e.clientX-r.left,e.clientY-r.top]);const n=e.target.closest('.n');const mv=EDIT&&!!n;drag=P.size>1?null:{i:n?+n.dataset.i:-1,t:e.target.closest('.tg')?.dataset.t,mv,sx:e.clientX,sy:e.clientY,far:false,ox:mv?M.elements[n.dataset.i].x:V.x,oy:mv?M.elements[n.dataset.i].y:V.y}});
$('map').addEventListener('pointermove',e=>{if(!P.has(e.pointerId))return;const r=$('map').getBoundingClientRect(),q=[e.clientX-r.left,e.clientY-r.top];
 if(P.size==2){const o=[...P].find(p=>p[0]!=e.pointerId)[1],p=P.get(e.pointerId),d0=Math.hypot(p[0]-o[0],p[1]-o[1]),d1=Math.hypot(q[0]-o[0],q[1]-o[1]);V.x+=(q[0]-p[0])/2;V.y+=(q[1]-p[1])/2;zoom(d1/(d0||1),(q[0]+o[0])/2,(q[1]+o[1])/2);P.set(e.pointerId,q);return}
 P.set(e.pointerId,q);if(!drag||busy)return;const dx=e.clientX-drag.sx,dy=e.clientY-drag.sy;if(!drag.far&&Math.hypot(dx,dy)<5)return;if(!drag.far&&drag.mv)remember();drag.far=true;
 if(!drag.mv){home=null;V.x=drag.ox+dx;V.y=drag.oy+dy;view()}else{const d=M.elements[drag.i];d.x=drag.ox+dx/V.k;d.y=drag.oy+dy/V.k;line(drag.i);$('N').children[drag.i].setAttribute('transform',`translate(${d.x} ${d.y})`);raf||=requestAnimationFrame(()=>{raf=0;drawEdges(drag?drag.i:-1)})}});
const up=e=>{P.delete(e.pointerId);if(!drag)return;const d=drag;drag=null;if(e.type=='pointerup'&&!d.far){d.t?filter('tag',M.tags[d.t]):d.i>=0?show(d.i):(closeInfo(),pick&&filter(pick.k,pick.v))}else if(d.far&&d.mv){cancelAnimationFrame(raf);raf=0;drawEdges();keep()}};$('map').addEventListener('pointerup',up);$('map').addEventListener('pointercancel',up);
$('map').addEventListener('wheel',e=>{if(!wheelZooms(e))return;e.preventDefault();const r=$('map').getBoundingClientRect();zoom(Math.exp(-e.deltaY*(e.ctrlKey&&Math.abs(e.deltaY)<50?.01:.0016)),e.clientX-r.left,e.clientY-r.top)},{passive:false});
$('map').addEventListener('keydown',e=>{const n=e.target.closest('.n');if(!n||busy)return;const i=+n.dataset.i,a={ArrowLeft:[-10,0],ArrowRight:[10,0],ArrowUp:[0,-10],ArrowDown:[0,10]}[e.key];if(e.key=='Enter'||e.key==' '){e.preventDefault();show(i)}else if(a&&EDIT){e.preventDefault();remember();const d=M.elements[i];d.x+=a[0];d.y+=a[1];n.setAttribute('transform',`translate(${d.x} ${d.y})`);drawEdges();keep()}});
addEventListener('keydown',e=>{if(e.key=='Escape'){closeInfo();pick&&filter(pick.k,pick.v)}});

/* Opening a map */
function say(t){$('busy').textContent=t||'';$('busy').hidden=!t}
async function openMap(m,redo){M=m;busy=true;M.colors=uniq(M.elements.map(e=>e.color));M.shapes=uniq(M.elements.map(e=>e.shape));M.colorOf={};M.colors.forEach((c,i)=>M.colorOf[c]=HUES[i%HUES.length]);
 M.shapeOf={};const taken=new Set();M.shapes.forEach(s=>{const k=KNOWN[s.toLowerCase()];if(k){M.shapeOf[s]=k;taken.add(k)}});M.shapes.forEach(s=>{if(!M.shapeOf[s]){const k=SHAPES.find(x=>!taken.has(x))||'circle';M.shapeOf[s]=k;taken.add(k)}});
 sel=-1;pick=null;$('info').hidden=true;$('title').textContent=M.title;$('ls').replaceChildren(...M.elements.map(e=>{const o=h('option');o.value=e.label;return o}));G=M.elements.map(geometry);
 const has=M.elements.map(e=>Number.isFinite(e.x)&&Number.isFinite(e.y)),share=has.filter(Boolean).length/has.length;
 if(EDIT&&(redo||share<1)){const some=!redo&&share>.7;await arrange(has.map(x=>!some||!x),f=>say(`Arranging the map… ${Math.round(f*100)}%`));say()}
 say();drawNodes();drawEdges();legend();more(false);fit();busy=false}

/* Descriptions: **bold**, "- " lists, and a heading where a paragraph opens with **Name:** or NAME. */
function bold(t,p){t.split(/\*\*(.+?)\*\*/).forEach((x,i)=>{if(x)i%2?h('b',x,p):p.append(x)});return p}
function text(t,b){let u=null;String(t||'').split(/\n/).forEach(q=>{q=q.trim();if(!q){u=null;return}
 if(/^[-•+] /.test(q)){u||=h('ul',null,b,'dots');bold(q.slice(2),h('li',null,u));return}u=null;
 const m=q.match(/^\*\*([^*]+?):\*\*\s*(.*)$/),c=!m&&q.match(/^([A-Z][A-Z &/-]{3,40})[.:]\s+(.*)$/);
 if(m){h('h3',m[1],b);if(m[2])bold(m[2],h('p',null,b))}else if(c){const z=c[1].toLowerCase();h('h3',(z[0].toUpperCase()+z.slice(1)).replace(/\bam\b/i,'AM'),b);bold(c[2],h('p',null,b))}else bold(q,h('p',null,b))})}

/* The text panel: drag its edge, use the arrow keys, or double-click for half the page and back */
const grip=$('grip'),box=grip.parentNode,wide=()=>Math.round(box.clientWidth/2);
function panel(w,save){if(w)box.style.setProperty('--pw',Math.min(wide(),Math.max(280,w))+'px');else box.style.removeProperty('--pw');if(sel>=0)frame();if(save)try{w?localStorage.setItem('portolan-panel',Math.round(w)):localStorage.removeItem('portolan-panel')}catch{}}
{let w=0,on=false;const to=e=>w=box.getBoundingClientRect().right-e.clientX;try{w=+localStorage.getItem('portolan-panel');if(w)box.style.setProperty('--pw',w+'px')}catch{}
grip.onpointerdown=e=>{on=true;grip.setPointerCapture(e.pointerId);e.preventDefault()};grip.onpointermove=e=>{if(on)panel(to(e))};grip.onpointerup=grip.onpointercancel=e=>{if(!on)return;on=false;if(w)panel(w,true)}
grip.ondblclick=()=>{const full=$('info').offsetWidth>=wide()-2;w=full?0:wide();panel(w,true)};
grip.onkeydown=e=>{const d={ArrowLeft:40,ArrowRight:-40}[e.key];if(!d)return;e.preventDefault();w=$('info').offsetWidth+d;panel(w,true)}}

/* Controls that both pages have */
$('more').onclick=()=>more(!$('map').classList.contains('all'));$('shut').onclick=closeInfo;$('fit').onclick=fit;$('zi').onclick=()=>zoom(1.25);$('zo').onclick=()=>zoom(.8);
$('q').oninput=e=>{const i=M.elements.findIndex(x=>x.label.toLowerCase()==e.target.value.trim().toLowerCase());if(i>=0)show(i)};$('q').onkeydown=e=>{if(e.key!='Enter')return;const v=e.target.value.trim().toLowerCase(),i=v?M.elements.findIndex(x=>x.label.toLowerCase().includes(v)):-1;if(i>=0)show(i)};
let last='';new ResizeObserver(()=>{const m=$('map'),x=m.clientWidth+'x'+(EDIT?'':m.clientHeight);if(M&&!busy&&x!=last){last=x;fit()}}).observe($('map'));
const fontsReady=()=>Promise.race([Promise.all([document.fonts.load(`500 28px ${FONT}`),document.fonts.load(`700 28px ${FONT}`)]),new Promise(r=>setTimeout(r,4000))]).catch(()=>{});
