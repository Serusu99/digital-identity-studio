/* AI photo prompts and loader. Prompts use fixed vocabulary only (never student text). Adults only. */
(function(){
const C=()=>window.DIS_CONFIG||{};
const PERSON={sunset:'watching the sunset',mountains:'hiking on a mountain trail',city:'walking through the city',coffee:'holding a coffee in a cafe',food:'enjoying a meal',gaming:'at a gaming desk with RGB lights',plants:'at home with houseplants',books:'reading in a library',gym:'training in a gym',concert:'at a live concert',neon:'on a neon-lit street at night',forest:'walking on a forest path',desk:'working at a desk with a laptop',cat:'petting a cat at home',pitch:'on a football pitch',road:'on a road trip next to a car',vinyl:'listening to vinyl records',art:'painting in an art studio',mood:'near a window in soft light'};
const SCENE={sunset:'sunset over the city skyline',mountains:'mountain trail viewpoint',city:'busy street scene',coffee:'latte art on a cafe table',food:'{food} meal, overhead shot',gaming:'gaming desk with RGB lights and a glowing monitor, no people',plants:'indoor plants by a bright window',books:'stack of books and a notebook on a desk',gym:'empty modern gym with dumbbells',concert:'concert crowd with stage lights',neon:'neon-lit street at night',forest:'forest path with sunlight',desk:'laptop and notebook on a tidy desk',cat:'a cat on a sofa',pitch:'football pitch at dusk',road:'open road trip view from a car',vinyl:'vinyl records and a turntable',art:'art supplies and a canvas',mood:'moody window light, still life'};
const FILT={warm:'warm tones',cool:'cool tones',film:'faded film look',mono:'black and white',vivid:'vivid colors',natural:''};
const TAIL='realistic candid smartphone photo, natural light, no text, no watermark';
const enabled=()=>!!(C().imageUrl&&/^https:\/\//.test(C().imageUrl));
function adult(a){a=+a;return a>=18?a:18}
function regionOf(d){return (window.GEN&&GEN.regions.find(r=>r.id===d.region))||{country:'',food:'a home-cooked meal'}}
function portraitPrompt(d){
  const r=regionOf(d),ai=(GEN.archetypes.find(a=>a.id===d.arch)||{}).ai||{};
  return `${d.demo} ${d.gender} aged ${adult(d.age)}, ${ai.role||'person'}, ${d.look}, wearing ${ai.wear||'casual clothes'}, ${ai.place||'in a bright room'}, friendly expression looking at the camera, head and shoulders portrait, ${TAIL}`;
}
function postPrompt(d,p){
  const r=regionOf(d),ai=(GEN.archetypes.find(a=>a.id===d.arch)||{}).ai||{};
  const f=FILT[p.filter]?', '+FILT[p.filter]:'',place=`, in ${d.city}, ${r.country}`;
  let s;
  if(p.person)s=`${d.demo} ${d.gender} aged ${adult(d.age)}, ${ai.role||'person'}, ${d.look}, wearing ${ai.wear||'casual clothes'}, ${PERSON[p.scene]||PERSON.mood}${place}`;
  else s=(SCENE[p.scene]||SCENE.mood).replace('{food}',r.food)+place;
  return s+f+', '+TAIL;
}
function urlFor(prompt,size,seed){
  return C().imageUrl.replace('{prompt}',encodeURIComponent(prompt)).replace('{w}',size).replace('{h}',size).replace('{seed}',seed);
}
/* Load one image. Tries a CORS-clean load (so it can be saved and exported). If that is blocked, falls back to a plain load (screen only). */
function loadOne(url,size,timeout){
  const attempt=(cors)=>new Promise((res,rej)=>{
    const im=new Image();let done=false;const t=setTimeout(()=>{if(!done){done=true;im.src='';rej(new Error('timeout'))}},timeout);
    if(cors)im.crossOrigin='anonymous';
    im.onload=()=>{if(done)return;done=true;clearTimeout(t);
      if(!cors)return res({live:url});
      try{const c=document.createElement('canvas');c.width=c.height=size;const s=Math.min(im.naturalWidth,im.naturalHeight),x=(im.naturalWidth-s)/2,y=(im.naturalHeight-s)/2;
        c.getContext('2d').drawImage(im,x,y,s,s,0,0,size,size);res({data:c.toDataURL('image/jpeg',.82)})}catch(e){res({live:url})}};
    im.onerror=()=>{if(done)return;done=true;clearTimeout(t);rej(new Error('error'))};
    im.src=url});
  return attempt(true).catch(()=>attempt(false));
}
let token=0;
/* jobs: [{key,prompt,size,seed}] run one at a time. cb: start(job), done(job,result), fail(job), end(okCount,failCount) */
function run(jobs,cb){
  const my=++token;let ok=0,bad=0;
  (async()=>{for(const j of jobs){
    if(my!==token)return;cb.start&&cb.start(j);
    let r=null;
    for(let k=0;k<2&&!r;k++){
      try{r=await loadOne(urlFor(j.prompt,j.size,j.seed),j.size,C().timeoutMs||90000)}catch(e){if(my!==token)return;if(k===0)await new Promise(s=>setTimeout(s,C().retryDelayMs||8000))}}
    if(my!==token)return;
    if(r){ok++;cb.done&&cb.done(j,r.data||r.live)}else{bad++;cb.fail&&cb.fail(j)}}
    if(my===token)cb.end&&cb.end(ok,bad)})();
  return my;
}
const cancel=()=>{token++};
window.AIIMG={enabled,portraitPrompt,postPrompt,urlFor,run,cancel,loadOne};
})();
