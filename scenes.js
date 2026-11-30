/* Digital Identity Studio: photo-style image generator.
   Draws original scenes as SVG in the browser (no network, no stock photos, no real people).
   window.SCENES.render(sceneId, seed, filterId, uid) -> SVG string */
(function(){
"use strict";
const rngOf=seed=>{let a=(seed>>>0)||1;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const pick=(r,a)=>a[Math.floor(r()*a.length)];
const rr=(r,a,b)=>a+(b-a)*r();
const ri=(r,a,b)=>Math.floor(rr(r,a,b+1));
const C=(h,s,l,a)=>a==null?`hsl(${((h%360)+360)%360},${s}%,${l}%)`:`hsla(${((h%360)+360)%360},${s}%,${l}%,${a})`;
const f=n=>Math.round(n*10)/10;
const lg=(id,x1,y1,x2,y2,st)=>`<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${st.map(s=>`<stop offset="${s[0]}" stop-color="${s[1]}"/>`).join('')}</linearGradient>`;
const rg=(id,st,cx=.5,cy=.5,rad=.5)=>`<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${rad}">${st.map(s=>`<stop offset="${s[0]}" stop-color="${s[1]}"/>`).join('')}</radialGradient>`;
const blur=(id,d)=>`<filter id="${id}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${d}"/></filter>`;
const poly=(pts,fill,extra='')=>`<polygon points="${pts.map(p=>f(p[0])+','+f(p[1])).join(' ')}" fill="${fill}" ${extra}/>`;

const S={};

S.sunset=(r,id)=>{const h=pick(r,[14,336,28,6]),hy=250,sx=rr(r,110,290);let o='';
 o+=`<defs>${lg(id+'s',0,0,0,1,[[0,C(h+245,55,22)],[.45,C(h+322,70,52)],[1,C(h,95,72)]])}${rg(id+'o',[[0,'#fffbe6'],[.35,C(h+18,100,76)],[1,C(h+18,100,62,0)]])}${lg(id+'w',0,0,0,1,[[0,C(h+8,80,55)],[1,C(h+245,55,20)]])}${blur(id+'b',2)}</defs>`;
 o+=`<rect width="400" height="400" fill="url(#${id}s)"/>`;
 o+=`<circle cx="${f(sx)}" cy="${hy-10}" r="150" fill="url(#${id}o)"/><circle cx="${f(sx)}" cy="${hy-6}" r="38" fill="#fff7dc"/>`;
 for(let i=0;i<4;i++){const y=rr(r,70,170),x=rr(r,0,300);o+=`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rr(r,60,130))}" ry="${f(rr(r,5,10))}" fill="${C(h+330,80,75,.35)}"/>`}
 o+=`<rect y="${hy}" width="400" height="150" fill="url(#${id}w)"/>`;
 for(let i=0;i<9;i++){const w=60-i*5.5;o+=`<rect x="${f(sx-w/2)}" y="${hy+4+i*9}" width="${f(Math.max(8,w))}" height="3" rx="1.5" fill="#fff3c6" opacity="${f(.85-i*.08)}"/>`}
 for(let i=0;i<14;i++){const x=rr(r,0,400),y=rr(r,hy+8,395);o+=`<rect x="${f(x)}" y="${f(y)}" width="${f(rr(r,20,60))}" height="2" rx="1" fill="${C(h+300,60,85,.25)}"/>`}
 const px=pick(r,[40,350]);const d=px<200?1:-1;
 o+=`<path d="M${px} 400 Q${px+d*14} 300 ${px+d*38} 215" stroke="#150d1c" stroke-width="9" fill="none" stroke-linecap="round"/>`;
 for(let i=0;i<6;i++){const a=-30+i*40;o+=`<path d="M${px+d*38} 215 q${f(Math.cos((a-90)*Math.PI/180)*60)} ${f(Math.sin((a-90)*Math.PI/180)*30-10)} ${f(Math.cos((a-60)*Math.PI/180)*90)} ${f(60+Math.sin((a-90)*Math.PI/180)*26)}" stroke="#150d1c" stroke-width="6" fill="none" stroke-linecap="round"/>`}
 for(let i=0;i<3;i++){const x=rr(r,120,300),y=rr(r,60,140);o+=`<path d="M${f(x)} ${f(y)} q6 -7 12 0 q6 -7 12 0" stroke="#1a1020" stroke-width="2" fill="none"/>`}
 return o};

S.mountains=(r,id)=>{const dawn=r()<.6,h=dawn?pick(r,[12,330,30]):215;let o='';
 o+=`<defs>${lg(id+'s',0,0,0,1,dawn?[[0,C(h+250,45,30)],[.6,C(h+320,60,65)],[1,C(h+20,90,80)]]:[[0,C(215,70,45)],[1,C(205,70,80)]])}${blur(id+'b',6)}</defs><rect width="400" height="400" fill="url(#${id}s)"/>`;
 if(dawn)o+=`<circle cx="${f(rr(r,80,320))}" cy="${ri(r,150,200)}" r="30" fill="#fff4d6" opacity=".9"/>`;
 const layers=4;
 for(let L=0;L<layers;L++){const base=170+L*45,amp=90-L*14,col=dawn?C(h+250,30+L*6,52-L*11):C(215,35+L*5,60-L*13);let pts=[[0,400],[0,base]];
  for(let x=0;x<=400;x+=rr(r,26,48)){pts.push([x,base-Math.abs(Math.sin(x*.015+L*2+r()))*amp*r()-r()*20])}
  pts.push([400,base],[400,400]);o+=poly(pts,col);
  if(L<layers-1)o+=`<rect y="${base+10}" width="400" height="60" fill="${C(h+20,60,88,.22)}" filter="url(#${id}b)"/>`}
 for(let i=0;i<30;i++){const x=rr(r,0,400),y=rr(r,330,400),s=rr(r,10,26);o+=poly([[x,y],[x-s*.35,y+s*1.1],[x+s*.35,y+s*1.1]],C(160,35,14))}
 return o};

S.city=(r,id)=>{const h=pick(r,[255,205,315,335]);let o='';
 o+=`<defs>${lg(id+'s',0,0,0,1,[[0,C(h,65,10)],[.7,C(h+25,60,28)],[1,C(h+45,80,50)]])}${blur(id+'b',5)}</defs><rect width="400" height="400" fill="url(#${id}s)"/>`;
 for(let i=0;i<40;i++)o+=`<circle cx="${f(rr(r,0,400))}" cy="${f(rr(r,0,170))}" r="${f(rr(r,.4,1.3))}" fill="#fff" opacity="${f(rr(r,.3,.9))}"/>`;
 o+=`<circle cx="${f(rr(r,60,340))}" cy="${f(rr(r,50,110))}" r="22" fill="#fdf3d0"/>`;
 for(let L=0;L<2;L++){let x=-10;const col=C(h,45,L?8:18);while(x<400){const w=rr(r,28,62),top=rr(r,L?170:130,L?260:230);o+=`<rect x="${f(x)}" y="${f(top)}" width="${f(w)}" height="${f(420-top)}" fill="${col}"/>`;
  for(let wy=top+10;wy<390;wy+=14)for(let wx=x+6;wx<x+w-8;wx+=11)if(r()<(L?.38:.18))o+=`<rect x="${f(wx)}" y="${f(wy)}" width="5" height="7" fill="${r()<.8?'#ffd98a':C(h+150,90,70)}" opacity="${f(rr(r,.6,1))}"/>`;x+=w+rr(r,0,6)}}
 o+=`<rect y="340" width="400" height="60" fill="${C(h,50,6)}"/>`;
 for(let i=0;i<8;i++)o+=`<rect x="${f(rr(r,0,380))}" y="${f(rr(r,348,392))}" width="${f(rr(r,14,50))}" height="3" fill="${pick(r,['#ff4fa3','#4fd1ff','#ffd24f'])}" opacity=".6" filter="url(#${id}b)"/>`;
 return o};

S.coffee=(r,id)=>{const wood=pick(r,[28,34,20]);let o='';
 o+=`<defs>${lg(id+'t',0,0,1,1,[[0,C(wood,40,48)],[1,C(wood,45,34)]])}${rg(id+'c',[[0,C(24,60,34)],[1,C(22,55,18)]])}${blur(id+'b',4)}</defs><rect width="400" height="400" fill="url(#${id}t)"/>`;
 for(let i=0;i<14;i++)o+=`<path d="M0 ${f(rr(r,0,400))} q200 ${f(rr(r,-20,20))} 400 ${f(rr(r,-20,20))}" stroke="${C(wood,30,26,.35)}" stroke-width="${f(rr(r,1,3))}" fill="none"/>`;
 const cx=rr(r,170,230),cy=rr(r,180,220);
 o+=`<ellipse cx="${cx+8}" cy="${cy+12}" rx="128" ry="128" fill="#000" opacity=".25" filter="url(#${id}b)"/>`;
 o+=`<circle cx="${cx}" cy="${cy}" r="118" fill="#f6f1e8"/><circle cx="${cx}" cy="${cy}" r="100" fill="#e9e1d3"/>`;
 o+=`<rect x="${cx+68}" y="${cy-18}" width="64" height="36" rx="18" fill="#f6f1e8" transform="rotate(${ri(r,-12,12)} ${cx} ${cy})"/>`;
 o+=`<circle cx="${cx}" cy="${cy}" r="80" fill="#fbf8f2"/><circle cx="${cx}" cy="${cy}" r="68" fill="url(#${id}c)"/>`;
 const art=pick(r,['heart','rosetta','dots']);
 if(art==='heart')o+=`<path d="M${cx} ${cy+34} C${cx-52} ${cy-6} ${cx-30} ${cy-42} ${cx} ${cy-14} C${cx+30} ${cy-42} ${cx+52} ${cy-6} ${cx} ${cy+34}Z" fill="#f4e4cc"/><path d="M${cx} ${cy+22} C${cx-30} ${cy-2} ${cx-18} ${cy-24} ${cx} ${cy-8} C${cx+18} ${cy-24} ${cx+30} ${cy-2} ${cx} ${cy+22}Z" fill="${C(26,55,30)}"/>`;
 else if(art==='rosetta')for(let i=0;i<6;i++)o+=`<ellipse cx="${cx}" cy="${cy+30-i*11}" rx="${34-i*3}" ry="6" fill="#f4e4cc" opacity="${f(.95-i*.05)}"/>`;
 else for(let i=0;i<5;i++)o+=`<circle cx="${cx}" cy="${cy}" r="${58-i*11}" fill="none" stroke="#f4e4cc" stroke-width="3" opacity=".75"/>`;
 o+=`<rect x="${cx-168}" y="${cy+80}" width="110" height="86" rx="6" fill="${pick(r,['#f7e9ba','#f3c8c8','#c8e3f3'])}" transform="rotate(${ri(r,-14,-4)} ${cx-110} ${cy+120})"/>`;
 for(let i=0;i<5;i++)o+=`<line x1="${cx-156}" y1="${cy+98+i*14}" x2="${cx-72}" y2="${cy+98+i*14}" stroke="#00000022" transform="rotate(${-9} ${cx-110} ${cy+120})"/>`;
 o+=`<ellipse cx="${cx-110}" cy="${cy-110}" rx="46" ry="26" fill="#e2b46c" transform="rotate(-24 ${cx-110} ${cy-110})"/><ellipse cx="${cx-110}" cy="${cy-116}" rx="34" ry="14" fill="#f0c98a" transform="rotate(-24 ${cx-110} ${cy-110})"/>`;
 return o};

S.food=(r,id)=>{let o='';const t=pick(r,['#efe9df','#d8d2c8','#f4efe7']);
 o+=`<rect width="400" height="400" fill="${t}"/>`;for(let i=0;i<8;i++)o+=`<path d="M${f(rr(r,0,400))} 0 C${f(rr(r,0,400))} 130 ${f(rr(r,0,400))} 260 ${f(rr(r,0,400))} 400" stroke="#00000012" stroke-width="${f(rr(r,1,3))}" fill="none"/>`;
 o+=`<defs>${blur(id+'b',5)}</defs><circle cx="208" cy="214" r="150" fill="#000" opacity=".2" filter="url(#${id}b)"/>`;
 const bowl=pick(r,['#2f4a6b','#b5523b','#3d6b57','#ece6da']);
 o+=`<circle cx="200" cy="200" r="150" fill="${bowl}"/><circle cx="200" cy="200" r="128" fill="#f3efe6"/>`;
 const secs=[['rice','#fffdf6'],['avocado','#8fbf55'],['salmon','#f08c6a'],['greens','#3f8f4a'],['corn','#f2cf4e'],['carrot','#ee8a2f']];
 const n=5;for(let i=0;i<n;i++){const a0=i*(360/n)*Math.PI/180,a1=(i+1)*(360/n)*Math.PI/180,col=secs[i%secs.length][1],cx=200+Math.cos((a0+a1)/2)*66,cy=200+Math.sin((a0+a1)/2)*66;
  o+=`<path d="M200 200 L${f(200+Math.cos(a0)*120)} ${f(200+Math.sin(a0)*120)} A120 120 0 0 1 ${f(200+Math.cos(a1)*120)} ${f(200+Math.sin(a1)*120)}Z" fill="${col}" opacity=".95"/>`;
  for(let k=0;k<12;k++){const rad=rr(r,20,108),an=rr(r,a0+.1,a1-.1);o+=`<ellipse cx="${f(200+Math.cos(an)*rad)}" cy="${f(200+Math.sin(an)*rad)}" rx="${f(rr(r,3,8))}" ry="${f(rr(r,2,5))}" fill="${C(rr(r,0,360),0,100,.0)}"/><circle cx="${f(200+Math.cos(an)*rad)}" cy="${f(200+Math.sin(an)*rad)}" r="${f(rr(r,2,5))}" fill="#00000014"/>`}}
 o+=`<circle cx="200" cy="200" r="34" fill="#fffdf8"/><circle cx="200" cy="200" r="15" fill="#f5b61f"/><circle cx="195" cy="195" r="4" fill="#ffe28a"/>`;
 for(let i=0;i<24;i++)o+=`<ellipse cx="${f(rr(r,90,310))}" cy="${f(rr(r,90,310))}" rx="3" ry="1.6" fill="#f6e9c8" transform="rotate(${ri(r,0,180)})" opacity=".0"/>`;
 o+=`<rect x="330" y="30" width="10" height="340" rx="5" fill="#8a5a33" transform="rotate(8 335 200)"/><rect x="350" y="30" width="10" height="340" rx="5" fill="#a46b3c" transform="rotate(8 355 200)"/>`;
 return o};

S.gaming=(r,id)=>{const h1=pick(r,[285,190,330,150]),h2=h1+pick(r,[60,120,180]);let o='';
 o+=`<defs>${lg(id+'s',0,0,0,1,[[0,'#0b0a17'],[1,'#17132b']])}${blur(id+'b',10)}${blur(id+'c',3)}${lg(id+'m',0,0,0,1,[[0,C(h1,80,42)],[.55,C(h2,80,40)],[1,'#111']])}</defs><rect width="400" height="400" fill="url(#${id}s)"/>`;
 o+=`<rect x="20" y="30" width="360" height="12" rx="6" fill="${C(h1,100,60)}" filter="url(#${id}b)"/><rect x="40" y="34" width="320" height="4" rx="2" fill="${C(h1,100,75)}"/>`;
 o+=`<rect x="70" y="88" width="260" height="170" rx="10" fill="${C(h2,100,55,.5)}" filter="url(#${id}b)"/><rect x="62" y="80" width="276" height="182" rx="12" fill="#0a0a0f"/><rect x="70" y="88" width="260" height="162" rx="6" fill="url(#${id}m)"/>`;
 const gy=190;o+=poly([[70,gy],[120,140],[160,176],[220,120],[290,180],[330,150],[330,250],[70,250]],C(h1,60,12,.85));
 o+=`<circle cx="${ri(r,230,290)}" cy="${ri(r,105,125)}" r="16" fill="#fff" opacity=".85"/>`;
 o+=`<rect x="80" y="96" width="64" height="7" rx="3" fill="#4cff9a"/><rect x="80" y="107" width="44" height="5" rx="2.5" fill="#ffd24f"/><rect x="286" y="96" width="36" height="14" rx="3" fill="#ffffff" opacity=".25"/>`;
 o+=`<circle cx="200" cy="210" r="7" fill="#fff"/><rect x="196" y="214" width="8" height="18" rx="3" fill="#fff"/><line x1="200" y1="170" x2="200" y2="190" stroke="#fff" stroke-width="2" opacity=".6"/>`;
 o+=`<rect x="186" y="262" width="28" height="30" fill="#15151c"/><rect x="150" y="288" width="100" height="8" rx="4" fill="#15151c"/>`;
 o+=`<rect y="318" width="400" height="82" fill="#0d0c16"/>`;
 o+=`<rect x="76" y="318" width="214" height="52" rx="8" fill="${C(h1,100,60,.5)}" filter="url(#${id}b)"/><rect x="82" y="322" width="202" height="44" rx="6" fill="#171720"/>`;
 for(let rw=0;rw<3;rw++)for(let k=0;k<14;k++)o+=`<rect x="${88+k*14}" y="${327+rw*12}" width="11" height="9" rx="2" fill="${C(h1+k*12,90,60,.9)}"/>`;
 o+=`<rect x="318" y="334" width="26" height="38" rx="12" fill="#171720" stroke="${C(h2,100,65)}" stroke-width="2"/>`;
 o+=`<path d="M20 300 q0 -52 40 -52 q40 0 40 52" stroke="#252532" stroke-width="10" fill="none"/><rect x="14" y="290" width="16" height="34" rx="7" fill="#2b2b3b"/><rect x="90" y="290" width="16" height="34" rx="7" fill="#2b2b3b"/>`;
 return o};

S.plants=(r,id)=>{let o='';const wall=pick(r,[38,24,95,150]);
 o+=`<defs>${lg(id+'s',0,0,1,1,[[0,C(wall,45,86)],[1,C(wall,40,70)]])}${blur(id+'b',8)}</defs><rect width="400" height="400" fill="url(#${id}s)"/>`;
 o+=poly([[200,0],[330,0],[130,400],[0,400]],'#fff6d8','opacity=".28" filter="url(#'+id+'b)"');
 o+=`<rect y="300" width="400" height="14" fill="#9b6a3f"/><rect y="314" width="400" height="86" fill="#7c5230"/>`;
 let x=30;const greens=[132,120,145,105];
 while(x<350){const w=rr(r,44,70),h=rr(r,36,60),pc=pick(r,['#c76b45','#e9d6b8','#4d6b75','#b58763']);
  o+=`<path d="M${f(x)} ${300-h} h${f(w)} l${-6} ${f(h)} h${f(-w+12)}Z" fill="${pc}"/><rect x="${f(x-3)}" y="${f(300-h-5)}" width="${f(w+6)}" height="9" rx="3" fill="${pc}"/>`;
  const n=ri(r,5,9);for(let i=0;i<n;i++){const a=-70+(140/(n-1))*i+rr(r,-10,10),len=rr(r,50,110);const g=pick(r,greens);
   o+=`<ellipse cx="${f(x+w/2)}" cy="${f(300-h-len/2)}" rx="${f(rr(r,9,15))}" ry="${f(len/2)}" fill="${C(g,50,rr(r,24,40))}" transform="rotate(${f(a)} ${f(x+w/2)} ${f(300-h)})"/>`}
  x+=w+rr(r,14,34)}
 o+=`<path d="M0 0 C60 40 20 100 70 150" stroke="${C(130,40,26)}" stroke-width="3" fill="none"/>`;for(let i=0;i<9;i++){const t=i/8,px=f(t*70*(1-t)*.6+t*70),py=f(t*150);o+=`<ellipse cx="${px}" cy="${py}" rx="9" ry="5" fill="${C(125,50,rr(r,28,40))}" transform="rotate(${ri(r,-60,60)} ${px} ${py})"/>`}
 return o};

S.books=(r,id)=>{let o='';const h=pick(r,[28,18,260]);
 o+=`<defs>${rg(id+'l',[[0,C(40,100,72,.9)],[1,C(40,100,60,0)]],.5,.5,.5)}${lg(id+'s',0,0,0,1,[[0,C(h,35,14)],[1,C(h,30,8)]])}${blur(id+'b',3)}</defs><rect width="400" height="400" fill="url(#${id}s)"/><circle cx="${ri(r,90,150)}" cy="120" r="190" fill="url(#${id}l)"/>`;
 let y=340;const cols=[0,200,28,330,150,45,260,10];for(let i=0;i<4;i++){const w=rr(r,170,240),hh=rr(r,24,34),x=rr(r,60,130);const c=C(pick(r,cols),rr(r,40,65),rr(r,28,42));
  o+=`<rect x="${f(x)}" y="${f(y-hh)}" width="${f(w)}" height="${f(hh)}" rx="3" fill="${c}"/><rect x="${f(x+w-10)}" y="${f(y-hh+3)}" width="10" height="${f(hh-6)}" fill="#f1e6cc"/><rect x="${f(x+14)}" y="${f(y-hh/2-2)}" width="${f(rr(r,30,70))}" height="4" rx="2" fill="#ffffff55"/>`;y-=hh}
 o+=`<rect x="${ri(r,190,230)}" y="${y-70}" width="70" height="70" rx="8" fill="#f3ede0"/><path d="M${ri(r,262,300)} ${y-60} q22 4 22 24 q0 20 -22 20" stroke="#f3ede0" stroke-width="7" fill="none"/>`;
 for(let i=0;i<3;i++)o+=`<path d="M${230+i*14} ${y-80} q-10 -18 0 -34 q10 -16 0 -34" stroke="#ffffff66" stroke-width="4" fill="none" filter="url(#${id}b)"/>`;
 return o};

S.gym=(r,id)=>{let o='';const h=pick(r,[10,210,140]);
 o+=`<defs>${lg(id+'s',0,0,0,1,[[0,'#101114'],[1,'#1d2026']])}${rg(id+'l',[[0,C(h,90,70,.5)],[1,C(h,90,60,0)]])}</defs><rect width="400" height="400" fill="url(#${id}s)"/><circle cx="${ri(r,150,250)}" cy="130" r="200" fill="url(#${id}l)"/>`;
 o+=`<rect y="318" width="400" height="82" fill="#16181d"/>`;for(let i=0;i<20;i++)o+=`<line x1="${i*22}" y1="318" x2="${i*22-30}" y2="400" stroke="#ffffff08"/>`;
 o+=`<rect x="26" y="262" width="348" height="12" rx="6" fill="#aeb4bf"/><rect x="26" y="258" width="348" height="4" fill="#ffffff55"/>`;
 [[84,70,150],[110,92,170],[290,70,150],[266,92,170]].forEach(([x,w,hh])=>{o+=`<rect x="${x-w/8}" y="${268-hh/2}" width="${w/4}" height="${hh}" rx="6" fill="#23262d"/><rect x="${x-w/8+3}" y="${268-hh/2+4}" width="3" height="${hh-8}" fill="#ffffff22"/>`});
 o+=`<rect x="170" y="240" width="60" height="44" rx="6" fill="#2a2d35"/>`;
 o+=`<path d="M70 360 a26 26 0 1 1 52 0 z" fill="#2c2f38"/><path d="M82 340 a14 14 0 0 1 28 0" stroke="#4a4f5c" stroke-width="7" fill="none"/>`;
 o+=`<ellipse cx="300" cy="352" rx="60" ry="9" fill="#e8eaee" opacity=".12"/>`;
 return o};

S.concert=(r,id)=>{const h1=pick(r,[300,200,340]),h2=h1+pick(r,[70,150]);let o='';
 o+=`<defs>${lg(id+'s',0,0,0,1,[[0,'#07060f'],[1,C(h1,60,16)]])}${blur(id+'b',6)}${[0,1,2,3].map(i=>lg(id+'g'+i,0,0,0,1,[[0,C(i%2?h1:h2,100,70,.85)],[1,C(i%2?h1:h2,100,60,0)]])).join('')}</defs><rect width="400" height="400" fill="url(#${id}s)"/>`;
 for(let i=0;i<4;i++){const x=60+i*90+rr(r,-10,10),tx=x+rr(r,-110,110);o+=poly([[x-6,0],[x+6,0],[tx+55,330],[tx-55,330]],`url(#${id}g${i})`,'opacity=".8"')}
 for(let i=0;i<4;i++)o+=`<circle cx="${60+i*90}" cy="8" r="9" fill="${C(i%2?h1:h2,100,85)}" filter="url(#${id}b)"/>`;
 o+=`<ellipse cx="200" cy="320" rx="260" ry="50" fill="${C(h1,80,60,.35)}" filter="url(#${id}b)"/>`;
 o+=`<rect y="318" width="400" height="82" fill="#05040a"/>`;
 for(let row=0;row<2;row++)for(let x=-10;x<420;x+=rr(r,26,36)){const y=345+row*28+rr(r,-3,3),s=row?15:12;o+=`<circle cx="${f(x)}" cy="${f(y)}" r="${s}" fill="#030208"/><rect x="${f(x-s*1.5)}" y="${f(y+s*.6)}" width="${f(s*3)}" height="60" rx="14" fill="#030208"/>`;
  if(r()<.28){const ax=x+rr(r,-10,10);o+=`<rect x="${f(ax-3)}" y="${f(y-s-34)}" width="6" height="36" rx="3" fill="#030208"/><rect x="${f(ax-6)}" y="${f(y-s-48)}" width="12" height="16" rx="2" fill="${C(h2,90,80)}" filter="url(#${id}b)"/>`}}
 return o};

S.neon=(r,id)=>{const hp=pick(r,[320,330,300]),hc=pick(r,[185,195,170]);let o='';
 o+=`<defs>${lg(id+'s',0,0,0,1,[[0,'#06101f'],[1,'#10213a']])}${blur(id+'b',7)}${blur(id+'c',2)}</defs><rect width="400" height="400" fill="url(#${id}s)"/>`;
 o+=`<rect x="0" y="60" width="130" height="300" fill="#0a1424"/><rect x="270" y="30" width="130" height="330" fill="#0b1527"/><rect x="130" y="130" width="140" height="230" fill="#0e192e"/>`;
 const signs=[[18,90,86,26,hp],[290,70,84,22,hc],[150,170,100,30,hc],[300,210,70,26,hp],[22,170,70,20,48],[160,230,70,16,hp]];
 signs.forEach(([x,y,w,h,hh])=>{o+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${C(hh,100,60,.8)}" filter="url(#${id}b)"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="none" stroke="${C(hh,100,82)}" stroke-width="2.5"/>`});
 for(let i=0;i<22;i++)o+=`<rect x="${f(rr(r,0,400))}" y="${f(rr(r,230,360))}" width="3" height="3" fill="#0f1a2c"/>`;
 o+=`<rect y="360" width="400" height="40" fill="#0b1220"/>`;
 signs.forEach(([x,y,w,h,hh])=>{o+=`<rect x="${x}" y="${362+rr(r,0,8)}" width="${w}" height="${f(rr(r,10,30))}" fill="${C(hh,100,60,.35)}" filter="url(#${id}b)"/>`});
 for(let i=0;i<60;i++){const x=rr(r,0,400),y=rr(r,0,380);o+=`<line x1="${f(x)}" y1="${f(y)}" x2="${f(x-4)}" y2="${f(y+16)}" stroke="#bcd7ff" stroke-width="1" opacity="${f(rr(r,.15,.4))}"/>`}
 return o};

S.forest=(r,id)=>{let o='';
 o+=`<defs>${lg(id+'s',0,0,0,1,[[0,'#d9ecd0'],[1,'#93b88a']])}${blur(id+'b',9)}</defs><rect width="400" height="400" fill="url(#${id}s)"/>`;
 for(let i=0;i<5;i++){const x=rr(r,0,400);o+=poly([[x,0],[x+18,0],[x+rr(r,60,160),400],[x+rr(r,0,80),400]],'#fffbe0',`opacity="${f(rr(r,.1,.25))}"`)}
 for(let L=0;L<3;L++){const n=7-L*2,col=C(140+L*6,30+L*8,44-L*14),op=.55+L*.22;for(let i=0;i<n;i++){const x=rr(r,-10,410),w=rr(r,10,22)+L*12;o+=`<rect x="${f(x)}" y="0" width="${f(w)}" height="400" fill="${col}" opacity="${f(op)}" transform="rotate(${f(rr(r,-2,2))} ${f(x)} 200)"/>`}
  o+=`<rect y="${150+L*30}" width="400" height="${90}" fill="#e8f3df" opacity=".28" filter="url(#${id}b)"/>`}
 o+=`<rect y="350" width="400" height="50" fill="${C(120,30,20)}"/>`;for(let i=0;i<26;i++){const x=rr(r,0,400),y=rr(r,345,400);o+=`<path d="M${f(x)} ${f(y)} q${f(rr(r,-18,18))} -28 ${f(rr(r,-10,10))} -${f(rr(r,26,46))}" stroke="${C(125,45,rr(r,28,40))}" stroke-width="3" fill="none"/>`}
 return o};

S.desk=(r,id)=>{let o='';const bg=pick(r,['#f4efe6','#dfe7ee','#f2e4e0']);o+=`<rect width="400" height="400" fill="${bg}"/>`;
 o+=`<defs>${blur(id+'b',4)}</defs>`;
 o+=`<rect x="40" y="40" width="210" height="140" rx="8" fill="#2c2f36" transform="rotate(${ri(r,-6,4)} 145 110)"/><rect x="48" y="48" width="194" height="124" rx="4" fill="#dbe7ff" transform="rotate(${ri(r,-6,4)} 145 110)"/>`;
 for(let i=0;i<7;i++)o+=`<rect x="58" y="${58+i*15}" width="${ri(r,60,160)}" height="6" rx="3" fill="${pick(r,['#7aa2f7','#9ece6a','#e0af68','#bb9af7'])}" transform="rotate(${ri(r,-6,4)} 145 110)" opacity=".9"/>`;
 o+=`<rect x="60" y="205" width="176" height="165" rx="4" fill="#fffef8" transform="rotate(${ri(r,2,9)} 148 288)" stroke="#00000014"/>`;
 for(let i=0;i<9;i++)o+=`<line x1="72" y1="${224+i*16}" x2="226" y2="${224+i*16}" stroke="#7aa2f755" transform="rotate(${ri(r,2,9)} 148 288)"/>`;
 o+=`<rect x="78" y="228" width="${ri(r,80,130)}" height="5" rx="2.5" fill="#2c2f36" transform="rotate(5 148 288)" opacity=".7"/>`;
 o+=`<rect x="262" y="210" width="12" height="130" rx="6" fill="#3a5bc7" transform="rotate(-14 268 275)"/>`;
 o+=`<circle cx="320" cy="90" r="46" fill="#00000022" filter="url(#${id}b)"/><circle cx="318" cy="86" r="44" fill="#fff"/><circle cx="318" cy="86" r="34" fill="${C(24,55,28)}"/>`;
 [['#ffe27a',270,170],['#ff9db8',312,188],['#9fe3b0',292,224]].forEach(([c,x,y])=>{o+=`<rect x="${x}" y="${y}" width="56" height="56" fill="${c}" transform="rotate(${ri(r,-10,10)} ${x+28} ${y+28})"/>`});
 o+=`<path d="M400 310 q-50 -10 -70 40 q40 20 70 -10Z" fill="${C(130,45,34)}"/><path d="M400 320 q-30 -4 -50 24" stroke="#ffffff55" stroke-width="2" fill="none"/>`;
 return o};

S.cat=(r,id)=>{let o='';const fur=pick(r,['#1d1b24','#3a3340','#4a3b32']);
 o+=`<defs>${lg(id+'s',0,0,0,1,[[0,'#0f1637'],[1,'#2d3a6b']])}${blur(id+'b',4)}</defs><rect width="400" height="400" fill="#16122a"/>`;
 o+=`<rect x="50" y="40" width="300" height="270" fill="url(#${id}s)"/>`;
 o+=`<circle cx="${ri(r,260,310)}" cy="92" r="24" fill="#fdf3d0"/><circle cx="${ri(r,268,318)}" cy="86" r="22" fill="#2b3769" opacity=".0"/>`;
 for(let i=0;i<24;i++)o+=`<circle cx="${f(rr(r,56,344))}" cy="${f(rr(r,46,200))}" r="${f(rr(r,.5,1.4))}" fill="#fff" opacity=".8"/>`;
 let x=52;while(x<346){const w=rr(r,22,44),t=rr(r,200,262);o+=`<rect x="${f(x)}" y="${f(t)}" width="${f(w)}" height="${f(310-t)}" fill="#111936"/>`;for(let k=0;k<6;k++)if(r()<.5)o+=`<rect x="${f(x+rr(r,3,w-8))}" y="${f(t+rr(r,6,40))}" width="5" height="6" fill="#ffd98a"/>`;x+=w+2}
 o+=`<rect x="44" y="34" width="312" height="8" fill="#251d33"/><rect x="44" y="34" width="8" height="286" fill="#251d33"/><rect x="348" y="34" width="8" height="286" fill="#251d33"/><rect x="198" y="34" width="6" height="276" fill="#251d33"/>`;
 o+=`<rect x="30" y="308" width="340" height="20" fill="#3a2a44"/><rect y="328" width="400" height="72" fill="#201a2b"/>`;
 const cx=ri(r,110,270);
 o+=`<ellipse cx="${cx}" cy="286" rx="46" ry="30" fill="${fur}"/><circle cx="${cx+34}" cy="260" r="24" fill="${fur}"/>${poly([[cx+16,244],[cx+20,222],[cx+32,240]],fur)}${poly([[cx+40,240],[cx+54,222],[cx+54,246]],fur)}<path d="M${cx-44} 292 q-34 4 -30 -30 q2 -18 18 -20" stroke="${fur}" stroke-width="12" fill="none" stroke-linecap="round"/><ellipse cx="${cx+28}" cy="260" rx="3" ry="5" fill="#d6f56b"/><ellipse cx="${cx+42}" cy="260" rx="3" ry="5" fill="#d6f56b"/>`;
 return o};

S.pitch=(r,id)=>{let o='';
 o+=`<defs>${lg(id+'s',0,0,0,1,[[0,'#14233f'],[1,'#37507f']])}${blur(id+'b',7)}${rg(id+'l',[[0,'#fff8d6'],[1,'#fff8d600']])}</defs><rect width="400" height="400" fill="url(#${id}s)"/>`;
 o+=`<circle cx="60" cy="60" r="70" fill="url(#${id}l)"/><circle cx="340" cy="60" r="70" fill="url(#${id}l)"/>`;
 o+=`<rect y="150" width="400" height="30" fill="#1e2b48"/>`;for(let i=0;i<150;i++)o+=`<circle cx="${f(rr(r,0,400))}" cy="${f(rr(r,152,178))}" r="2.2" fill="${pick(r,['#e63946','#f1faee','#ffd166','#4cc9f0'])}" opacity=".85"/>`;
 for(let i=0;i<8;i++){const x0=-120+i*80,x1=-400+i*160;o+=poly([[x0,180],[x0+80,180],[x1+160+(i*0),400],[x1,400]],i%2?'#2f8f46':'#35a04e')}
 o+=`<rect x="150" y="192" width="100" height="44" fill="none" stroke="#ffffffcc" stroke-width="2"/><line x1="150" y1="192" x2="250" y2="192" stroke="#fff" stroke-width="3"/><line x1="150" y1="192" x2="150" y2="236" stroke="#fff" stroke-width="3"/><line x1="250" y1="192" x2="250" y2="236" stroke="#fff" stroke-width="3"/>`;
 for(let i=0;i<8;i++)o+=`<line x1="${150+i*14.3}" y1="192" x2="${150+i*14.3}" y2="236" stroke="#ffffff55"/>`;
 o+=`<ellipse cx="200" cy="360" rx="150" ry="14" fill="#0006" filter="url(#${id}b)"/>`;
 const bx=ri(r,150,250);o+=`<circle cx="${bx}" cy="330" r="30" fill="#fff"/><path d="M${bx} 316 l12 9 -5 14 h-14 l-5 -14z" fill="#222"/><circle cx="${bx}" cy="330" r="30" fill="none" stroke="#bbb"/>`;
 return o};

S.road=(r,id)=>{const h=pick(r,[20,340,36]);let o='';
 o+=`<defs>${lg(id+'s',0,0,0,1,[[0,C(h+240,55,30)],[.5,C(h+320,70,60)],[1,C(h,95,75)]])}</defs><rect width="400" height="400" fill="url(#${id}s)"/>`;
 o+=`<circle cx="${ri(r,150,250)}" cy="205" r="42" fill="#fff2c9" opacity=".95"/>`;
 let p=[[0,400],[0,230]];for(let x=0;x<=400;x+=rr(r,30,60))p.push([x,215+Math.sin(x*.03)*14+rr(r,-8,8)]);p.push([400,400]);o+=poly(p,C(h+330,35,22));
 const vx=ri(r,170,230);o+=poly([[vx-6,232],[vx+6,232],[400,400],[0,400]],'#2c2a33');
 o+=poly([[vx-6,232],[vx-4,232],[100,400],[60,400]],'#ffd166','opacity=".0"');
 for(let i=0;i<7;i++){const t=(i+.5)/7,y=232+(168)*t*t,hh=3+t*22,w=1+t*7;o+=`<rect x="${f(vx-w/2+(200-vx)*t*0)}" y="${f(y)}" width="${f(w)}" height="${f(hh)}" fill="#f6e7a1"/>`}
 for(let i=0;i<6;i++){const t=(i+.3)/6,x=vx+(i%2?1:-1)*(10+t*210),y=225+t*150;o+=`<rect x="${f(x)}" y="${f(y-70*t)}" width="${f(3+3*t)}" height="${f(70*t)}" fill="#1a1522"/>`}
 return o};

S.vinyl=(r,id)=>{let o='';const lab=pick(r,[0,200,45,330]);
 o+=`<defs>${lg(id+'s',0,0,1,1,[[0,'#6a4a33'],[1,'#3d2a1d']])}${blur(id+'b',6)}${rg(id+'g',[[0,'#ffffff30'],[1,'#ffffff00']])}</defs><rect width="400" height="400" fill="url(#${id}s)"/>`;
 for(let i=0;i<12;i++)o+=`<path d="M0 ${f(rr(r,0,400))} q200 ${f(rr(r,-16,16))} 400 ${f(rr(r,-16,16))}" stroke="#00000022" stroke-width="2" fill="none"/>`;
 o+=`<circle cx="210" cy="214" r="160" fill="#000" opacity=".4" filter="url(#${id}b)"/><circle cx="200" cy="200" r="158" fill="#0e0e12"/>`;
 for(let i=0;i<22;i++)o+=`<circle cx="200" cy="200" r="${50+i*4.7}" fill="none" stroke="#ffffff${i%3?'0b':'18'}" stroke-width="1.3"/>`;
 o+=poly([[200,200],[330,60],[400,100],[300,260]],'url(#'+id+'g)','opacity=".6"');
 o+=`<circle cx="200" cy="200" r="48" fill="${C(lab,75,55)}"/><circle cx="200" cy="200" r="40" fill="none" stroke="#ffffff66" stroke-width="1.5"/><circle cx="200" cy="200" r="6" fill="#0e0e12"/>`;
 o+=`<circle cx="360" cy="60" r="20" fill="#2a2a30"/><path d="M360 60 L${ri(r,258,276)} 150" stroke="#c9ced6" stroke-width="7" stroke-linecap="round"/><rect x="${ri(r,246,262)}" y="146" width="22" height="12" rx="3" fill="#2a2a30" transform="rotate(-24 260 152)"/>`;
 return o};

S.art=(r,id)=>{let o='';o+=`<rect width="400" height="400" fill="${pick(r,['#efe7da','#e5ebf0','#f3e6e3'])}"/><defs>${blur(id+'b',3)}</defs>`;
 o+=`<path d="M90 400 L170 40 M310 400 L230 40 M200 400 L200 60" stroke="#8b6a4a" stroke-width="9" fill="none"/>`;
 o+=`<rect x="96" y="70" width="208" height="200" fill="#fdfaf3" stroke="#8b6a4a" stroke-width="6"/>`;
 const cols=[0,20,45,200,260,330,150];for(let i=0;i<9;i++){const c=C(pick(r,cols),rr(r,60,90),rr(r,45,65),.9),x=rr(r,110,290),y=rr(r,84,256);o+=pick(r,[`<circle cx="${f(x)}" cy="${f(y)}" r="${f(rr(r,14,48))}" fill="${c}"/>`,`<rect x="${f(x-30)}" y="${f(y-12)}" width="${f(rr(r,40,110))}" height="${f(rr(r,10,30))}" rx="6" fill="${c}" transform="rotate(${ri(r,-30,30)} ${f(x)} ${f(y)})"/>`,`<path d="M${f(x-50)} ${f(y)} q${f(rr(r,20,50))} ${f(rr(r,-50,50))} ${f(rr(r,80,120))} 0" stroke="${c}" stroke-width="${f(rr(r,5,14))}" fill="none" stroke-linecap="round"/>`])}
 o+=`<path d="M0 0H400V70H0Z" fill="#00000000"/><ellipse cx="70" cy="340" rx="56" ry="38" fill="#e9dcc3" transform="rotate(-12 70 340)"/>`;
 for(let i=0;i<6;i++)o+=`<circle cx="${f(40+rr(r,0,60))}" cy="${f(322+rr(r,0,36))}" r="7" fill="${C(pick(r,cols),80,55)}"/>`;
 o+=`<path d="M330 400 l24 -70" stroke="#c9884a" stroke-width="7" stroke-linecap="round"/><path d="M354 330 l8 -26" stroke="#333" stroke-width="5" stroke-linecap="round"/>`;
 return o};

S.mood=(r,id)=>{let o='';const h=ri(r,0,360);
 o+=`<defs>${blur(id+'b',34)}${lg(id+'s',0,0,1,1,[[0,C(h,80,78)],[1,C(h+70,80,68)]])}</defs><rect width="400" height="400" fill="url(#${id}s)"/><g filter="url(#${id}b)">`;
 for(let i=0;i<6;i++)o+=`<circle cx="${f(rr(r,0,400))}" cy="${f(rr(r,0,400))}" r="${f(rr(r,60,130))}" fill="${C(h+ri(r,0,120),85,pick(r,[55,65,78]))}" opacity=".8"/>`;
 o+=`</g>`;return o};

const FILTERS={
  natural:'',
  warm:'<feColorMatrix type="matrix" values="1.08 0 0 0 .03  0 1.0 0 0 0  0 0 .86 0 -.02  0 0 0 1 0"/>',
  cool:'<feColorMatrix type="matrix" values=".9 0 0 0 0  0 1 0 0 .01  0 0 1.12 0 .03  0 0 0 1 0"/>',
  film:'<feColorMatrix type="matrix" values=".82 .06 .04 0 .1  .04 .8 .06 0 .08  .03 .06 .74 0 .09  0 0 0 1 0"/>',
  mono:'<feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncR type="linear" slope="1.12" intercept="-.04"/><feFuncG type="linear" slope="1.12" intercept="-.04"/><feFuncB type="linear" slope="1.12" intercept="-.04"/></feComponentTransfer>',
  vivid:'<feColorMatrix type="saturate" values="1.7"/><feComponentTransfer><feFuncR type="linear" slope="1.1" intercept="-.04"/><feFuncG type="linear" slope="1.1" intercept="-.04"/><feFuncB type="linear" slope="1.1" intercept="-.04"/></feComponentTransfer>'
};

const NAMES={sunset:'Sunset by the sea',mountains:'Mountains',city:'City at night',coffee:'Coffee',food:'Food bowl',gaming:'Gaming setup',plants:'Plants and pots',books:'Books and tea',gym:'Gym',concert:'Concert lights',neon:'Neon street',forest:'Forest',desk:'Study desk',cat:'Cat at the window',pitch:'Football pitch',road:'Road trip',vinyl:'Vinyl record',art:'Art studio',mood:'Colorful mood'};

function render(scene,seed,filter,uid){
  const sc=S[scene]?scene:'mood',r=rngOf((seed|0)*7919+sc.length*131+sc.charCodeAt(0)*17),id='g-'+uid+'-';
  const fm=FILTERS[filter]!==undefined?filter:'natural';
  const body=S[sc](r,id);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" role="img" aria-label="${NAMES[sc]} (generated image)">`+
   `<defs><filter id="${id}F" color-interpolation-filters="sRGB">${FILTERS[fm]||'<feOffset/>'}</filter>`+
   `<filter id="${id}N"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="${(seed|0)%99}"/><feColorMatrix type="saturate" values="0"/></filter>`+
   `<radialGradient id="${id}V" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".38"/></radialGradient></defs>`+
   `<g filter="url(#${id}F)">${body}</g>`+
   `<rect width="400" height="400" filter="url(#${id}N)" opacity=".16" style="mix-blend-mode:soft-light"/>`+
   `<rect width="400" height="400" fill="url(#${id}V)"/></svg>`;
}
window.SCENES={render,list:Object.keys(S),names:NAMES,filters:Object.keys(FILTERS)};
})();
