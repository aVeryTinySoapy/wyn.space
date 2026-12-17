'use strict';
// Tiny, browser-local interactions. No account or personal data required.
function readLocal(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}
function writeLocal(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}
let mochi = readLocal('wyn-mochi', {pets:0,treats:0,plays:0});
const mochiPoses = {
  idle: {frames:['mochi.png'],label:'Mochi is relaxing.',reaction:'mrrp! hello, friend ♡'},
  pet: {frames:['mochi-happy.png'],label:'Mochi is purring.',reaction:'purrrrrr ♡',duration:2600},
  treat: {frames:['mochi-eat-1.png','mochi-eat-2.png','mochi-eat-3.png'],label:'Mochi is munching a little star biscuit.',reaction:'cronch cronch! thank you ♡',interval:1150,duration:4800},
  full: {frames:['mochi-happy.png'],label:'Mochi finished the whole biscuit!',reaction:'all gone! yummy ♡',duration:2300},
  nap: {frames:['mochi-sleep-1.png','mochi-sleep-2.png'],label:'Mochi is sleeping. Tap to wake.',reaction:'zzz… tiny dreams of fish',interval:850},
  play: {frames:['mochi-play-1.png','mochi-play-2.png'],label:'Mochi is chasing a ball of yarn.',reaction:'zoomies! ✧',interval:270,duration:4000}
};
let mochiPose='idle', mochiFrameTimer, mochiEndTimer;
const reduceMochiMotion=matchMedia('(prefers-reduced-motion: reduce)');
const spriteCache = Object.values(mochiPoses).flatMap(p=>p.frames).map(file=>{const img=new Image();img.src='assets/'+file;return img});
function showMochi() {
  const mood = document.getElementById('mochi-mood');
  if(mood) mood.textContent=mochiPoses[mochiPose].label+' '+Number(mochi.pets||0)+' pets · '+Number(mochi.treats||0)+' treats · '+Number(mochi.plays||0)+(Number(mochi.plays||0)===1?' playtime':' playtimes');
}
function drawMochiFrame(file){
  const source='assets/'+file;
  const large=document.getElementById('big-cat-img');
  if(large){large.src=source;large.alt=mochiPoses[mochiPose].label}
  const normal=document.querySelector('.kitty-normal'), happy=document.querySelector('.kitty-happy');
  if(normal) normal.src=source;
  if(happy) happy.src=mochiPose==='idle'?'assets/mochi-happy.png':source;
}
function setMochiPose(pose){
  clearInterval(mochiFrameTimer);clearTimeout(mochiEndTimer);
  mochiPose=pose;const config=mochiPoses[pose];let frame=0;
  const stage=document.getElementById('big-cat'), dock=document.getElementById('cat-companion'), reaction=document.getElementById('cat-reaction'), nap=document.getElementById('cat-nap');
  if(stage){stage.dataset.pose=pose;stage.classList.remove('bounce','sleeping');if(pose==='pet'||pose==='play'){void stage.offsetWidth;stage.classList.add('bounce')}}
  if(dock)dock.dataset.pose=pose;
  if(reaction)reaction.textContent=config.reaction;
  if(nap){nap.textContent=pose==='nap'?'☀ Wake up':'☾ Nap';nap.setAttribute('aria-pressed',String(pose==='nap'))}
  if(pose==='nap'||pose==='treat'||pose==='play'||pose==='full'){
    clearTimeout(kittyTimer);clearTimeout(bubbleTimer);
    if(dock)dock.classList.remove('petting');
    if(kittyMessage){kittyMessage.textContent=config.reaction;kittyMessage.hidden=false;kittyMessage.classList.remove('leaving');kittyMessage.classList.add('appearing');bubbleTimer=setTimeout(()=>{kittyMessage.hidden=true;kittyMessage.classList.remove('appearing')},2800)}
  } else if(pose==='idle'&&dock) {
    dock.classList.remove('petting');
    if(kittyMessage){kittyMessage.hidden=true;kittyMessage.classList.remove('appearing','leaving')}
  }
  drawMochiFrame(config.frames[0]);showMochi();
  if(config.frames.length>1&&!reduceMochiMotion.matches)mochiFrameTimer=setInterval(()=>{frame=pose==='treat'?Math.min(frame+1,config.frames.length-1):(frame+1)%config.frames.length;drawMochiFrame(config.frames[frame]);if(pose==='treat'&&frame===2){if(reaction)reaction.textContent='all gone! ♡';if(kittyMessage&&!kittyMessage.hidden)kittyMessage.textContent='all gone! yummy ♡'}},config.interval);
  if(config.duration)mochiEndTimer=setTimeout(()=>setMochiPose(pose==='treat'?'full':'idle'),config.duration);
}
window.addEventListener('mochi-pet', () => {
  mochi.pets=Number(mochi.pets||0)+1;writeLocal('wyn-mochi',mochi);setMochiPose('pet');
});
function careMochi(action) {
  if(action==='nap'){setMochiPose(mochiPose==='nap'?'idle':'nap');return mochiPose==='nap'?'Mochi curled up for a nap. zzz…':'Mochi is awake again! ♡'}
  const key=action==='treat'?'treats':'plays';
  mochi[key]=Number(mochi[key]||0)+1;writeLocal('wyn-mochi',mochi);setMochiPose(action);
  return action==='treat'?'Mochi accepted a tiny star-shaped biscuit. cronch! ♡':'Mochi is chasing a ball of yarn. Zoomies! ✧';
}
setMochiPose('idle');
reduceMochiMotion.addEventListener('change',()=>setMochiPose(mochiPose));
const room = document.querySelector('.workshop-frame');
if (room) {
  const rain = document.querySelector('.room-rain');
  for(let n=0;n<12;n++){
    const drop = document.createElement('i');
    drop.style.setProperty('--x', (n*9)%100+'%');
    drop.style.setProperty('--delay', -(n*.13)+'s');
    rain.append(drop);
  }
  let weather = readLocal('wyn-weather', 'clear');
  const setWeather = () => room.dataset.weather = weather;
  setWeather();
  document.getElementById('room-weather').addEventListener('click', () => {
    weather = weather === 'rain' ? 'clear' : 'rain'; writeLocal('wyn-weather', weather); setWeather();
    toast(weather === 'rain' ? 'A little pixel shower ☂' : 'The sky is clear again ✧');
  });
  document.getElementById('room-plant').addEventListener('click', () => {
    const day = new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Manila',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
    if (readLocal('wyn-plant', '') === day) return toast('Your little plant is already watered today ♡');
    writeLocal('wyn-plant', day);
    document.getElementById('room-plant').classList.add('watered');
    toast('The plant is happy! Come back tomorrow ✿');
    setTimeout(()=>document.getElementById('room-plant').classList.remove('watered'),1000);
  });
}
const tryCommand = new URLSearchParams(location.search).get('try');

const repos = document.getElementById('github-repos');
if (repos) {
  const failed = () => { repos.textContent = 'Live GitHub data isn’t available right now. You can still browse my public repositories using the link below.'; };
  const controller = new AbortController();
  const timer = setTimeout(()=>controller.abort(),7000);
  fetch('https://api.github.com/users/aVeryTinySoapy/repos?sort=updated&per_page=6', {signal:controller.signal})
  .then(r=>{ if(!r.ok) throw Error('GitHub unavailable'); return r.json(); })
  .then(data=>{
    if(!Array.isArray(data)) throw Error('Invalid repository data');
    const list=data.filter(r=>!r.fork).slice(0,4);
    repos.replaceChildren();
    if(!list.length){ repos.textContent='No recent public repositories to show.';return; }
    for(const repo of list){
      const a=document.createElement('a');a.className='repo-row';a.href='https://github.com/aVeryTinySoapy/'+encodeURIComponent(repo.name);a.target='_blank';a.rel='noopener';
      const heading=document.createElement('strong');heading.textContent=repo.name;
      const detail=document.createElement('small');detail.textContent=(repo.language || 'Repository')+' · Updated '+new Date(repo.updated_at).toLocaleDateString();
      a.append(heading,detail);repos.append(a);
    }
  }).catch(failed).finally(()=>clearTimeout(timer));
}
// Visible room controls work identically on mouse and touch.
if(room){
  const status=document.getElementById('room-status');
  document.getElementById('room-weather').addEventListener('click',()=>{if(status)status.textContent=room.dataset.weather==='rain'?'Rain is falling outside the window.':'Clear sky — look out the window.';});
  document.getElementById('room-plant').addEventListener('click',()=>{if(status)status.textContent='The little plant has been watered today. ♡';});
  window.addEventListener('mochi-pet',()=>{if(status)status.textContent='Mochi purrs and sends a tiny heart! ♡';});
}
