'use strict';
const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
const held=new Set(), bindings=new Map(Array.from(document.querySelectorAll('[data-key]'),el=>[el.dataset.key,el]));
let time=0,stage,phaseTime,round,timer,paused=false,red,blue,brain,win,freeze,shake,effects,buffer;
let audio,soundOn=true;
const HOLD_MS=250;
let mouseDownAt=null,mouseGuard=false;

function wakeAudio(){
  if(!soundOn || !window.AudioContext)return;
  if(!audio)audio=new AudioContext();
  if(audio.state==='suspended')audio.resume().catch(()=>{});
}
function tone(pitch,end,dur,amp=.08,kind='square',delay=0){
  if(!audio||!soundOn)return;
  const at=audio.currentTime+delay,vol=audio.createGain(),osc=audio.createOscillator();
  osc.type=kind;osc.frequency.setValueAtTime(pitch,at);
  osc.frequency.exponentialRampToValueAtTime(end,at+dur);
  vol.gain.setValueAtTime(.001,at);vol.gain.linearRampToValueAtTime(amp,at+.006);
  vol.gain.exponentialRampToValueAtTime(.001,at+dur);
  osc.connect(vol).connect(audio.destination);osc.start(at);osc.stop(at+dur);
}
function noise(dur,cutoff,gain){
  if(!audio||!soundOn)return;
  const buf=audio.createBuffer(1,Math.ceil(audio.sampleRate*dur),audio.sampleRate);
  const wave=buf.getChannelData(0);
  for(let i=0;i<wave.length;i++)wave[i]=(Math.random()-.5)*gain*(1-i/wave.length)**2;
  const src=audio.createBufferSource(),filter=audio.createBiquadFilter();
  filter.frequency.value=cutoff;src.buffer=buf;
  src.connect(filter).connect(audio.destination);src.start();
}
function bell(){
  for(let d of [0,.115])for(let f of [870,1310,1710,2240])tone(f,f*.99,.68,.057,'sine',d);
}
function boxer(id,wins=0){
  return {id,wins,x:id?391:153,v:0,walk:0,dir:id?-1:1,hp:100,trail:100,energy:100,
    charge:0,brace:0,tuck:0,stunTime:0,bigHit:false,stun:0,slip:0,slipWait:0,regen:0,push:0,block:false,guardAge:0,move:null,combo:0,comboTime:0,fall:0,low:0};
}
function resetRound(fresh){
  round=fresh?1:round+1;
  timer=60;freeze=shake=0;win=null;effects=[];
  red=boxer(0,fresh?0:red.wins);blue=boxer(1,fresh?0:blue.wins);
  brain={wait:.2,walk:0,guard:0,rest:0,seen:null,counter:0,pursue:0,follow:0,anticipate:0,replyWindow:0,replies:0,bait:0,probeCount:0,last:null,repeat:0};
  buffer=null;
}
function change(next){
  stage=next;phaseTime=0;
  if(next==='end')clearKeys();
  const text={ready:'开始对战',intro:'第 '+round+' 回合',fight:'对战中',end:win===null?'平局':win===red?'红方胜':'蓝方胜',result:win===red?'你赢了，要再打一次吗？':'你被犬绒Mofu打败了，你才是沙包'};
  $('message').textContent=text[next];
  if(next==='result'){
    $('resultText').textContent=text[next];
    $('again').textContent=win===red?'再打一次':'再试一次';
    $('result').showModal();
  }else if($('result').open)$('result').close();
  controls();
}
function controls(){
  const finished=stage==='result';
  document.body.classList.toggle('finished',finished);
  $('actions').hidden=!paused&&stage!=='ready';
  $('start').querySelector('span').textContent=paused?'继续游戏':'开始对战';
  $('restart').hidden=!paused||stage==='ready';
  $('pauseIcon').setAttribute('d',paused?'M4 2v16h3v-2h3v-2h3v-2h3V8h-3V6h-3V4H7V2z':'M4 3h4v14H4zm8 0h4v14h-4z');
  $('pause').disabled=finished||decided();
  $('pause').title=(paused?'继续':'暂停')+' (Esc)';
  $('pause').ariaLabel=paused?'继续':'暂停';
}
function begin(){
  wakeAudio();clearKeys();paused=false;resetRound(true);
  change('intro');tone(360,720,.18);
}
function mainAction(){
  if(paused)togglePause();
  else if(stage==='ready'||stage==='result')begin();
}
function clearKeys(){
  held.clear();buffer=null;
  mouseGuard=false;cancelCharge();
  for(let b of bindings.values())b.classList.remove('held');
}
function decided(){return stage==='end'&&win?.wins>=2}
function togglePause(){
  if(stage==='result'||decided())return;
  clearKeys();paused=!paused;controls();wakeAudio();
  tone(paused?540:270,paused?270:540,.12,.05);
}
function toggleSound(){
  soundOn=!soundOn;
  const btn=$('sound');btn.setAttribute('aria-pressed',String(soundOn));
  btn.ariaLabel=soundOn?'关闭声音':'打开声音';btn.title=btn.ariaLabel+' (M)';
  wakeAudio();tone(520,830,.11);
}
async function toggleScreen(){
  try{
    if(document.fullscreenElement)await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  }catch{$('screen').title='请按 F11 全屏'}
}
document.addEventListener('fullscreenchange',()=>{
  const full=!!document.fullscreenElement;
  $('screen').ariaLabel=full?'退出全屏':'全屏';$('screen').title=$('screen').ariaLabel+' (F)';
  $('expand').setAttribute('d',full?'M2 6h4V2h2v6H2zm10-4h2v4h4v2h-6zM2 12h6v6H6v-4H2zm10 0h6v2h-4v4h-2z':'M2 2h6v2H4v4H2zm10 0h6v6h-2V4h-4zM2 12h2v4h4v2H2zm14 0h2v6h-6v-2h4z');
});
$('sound').onclick=toggleSound;$('screen').onclick=toggleScreen;
$('pause').onclick=togglePause;$('start').onclick=mainAction;$('restart').onclick=begin;
$('again').onclick=begin;
$('result').oncancel=e=>e.preventDefault();
function press(key){
  if(key==='KeyR'){begin();return}
  if(key==='Space')cancelCharge();
  if(paused||stage==='result')return;
  held.add(key);
  bindings.get(key)?.classList.add('held');
  if(['Space','KeyJ','KeyK'].includes(key)&&stage==='fight')buffer={key,left:.145};
}
function release(key){
  held.delete(key);bindings.get(key)?.classList.remove('held');
}
function cancelCharge(){
  mouseDownAt=null;red.charge=0;
  if(!held.has('KeyK'))bindings.get('KeyK').classList.remove('held');
  if(!held.has('KeyJ'))bindings.get('KeyJ').classList.remove('held');
}
function finishCharge(heavy){
  const woundUp=red.charge>.5;
  cancelCharge();
  buffer={key:heavy?'KeyK':'KeyJ',left:.145,woundUp:heavy&&woundUp};
}
function pollCharge(){
  if(mouseDownAt===null)return;
  const elapsed=performance.now()-mouseDownAt;
  red.charge=free(red)?clamp((elapsed-65)/(HOLD_MS-65),0,1):0;
  if(elapsed>=HOLD_MS)finishCharge(true);
}
// Mouse down/up handles both buttons even when the second button is
// pressed before the first is released. Releasing outside the ring is safe.
screenCanvas.addEventListener('mousedown',e=>{
  if(paused||stage!=='fight'||(e.button!==0&&e.button!==2))return;
  e.preventDefault();
  if(e.button===2){
    cancelCharge();mouseGuard=true;
    bindings.get('KeyL').classList.add('held');
  }else if(!mouseGuard){
    mouseDownAt=performance.now();
    bindings.get('KeyJ').classList.add('held');
  }
});
window.addEventListener('mouseup',e=>{
  if(e.button===2){
    mouseGuard=false;
    if(!held.has('KeyL'))bindings.get('KeyL').classList.remove('held');
  }
  if(e.button===0){
    if(!held.has('KeyJ'))bindings.get('KeyJ').classList.remove('held');
    if(mouseDownAt!==null)finishCharge(performance.now()-mouseDownAt>=HOLD_MS);
  }
});
screenCanvas.addEventListener('contextmenu',e=>e.preventDefault());
const shortcuts={KeyM:toggleSound,KeyF:toggleScreen,Escape:togglePause,KeyP:togglePause,Enter:mainAction};
const mapKey=key=>({ArrowLeft:'KeyA',ArrowRight:'KeyD'})[key]||key;
window.addEventListener('keydown',e=>{
  if(stage==='result'&&e.code==='Space')return;
  const k=mapKey(e.code);
  if(e.altKey||e.metaKey||e.ctrlKey||(!bindings.has(k)&&!shortcuts[k]))return;
  if(k==='Enter'&&e.target.tagName==='BUTTON'&&e.target.matches(':focus-visible')&&e.target!==$('start'))return;
  e.preventDefault();
  if(e.repeat)return;
  if(shortcuts[k])shortcuts[k]();else press(k);
});
window.addEventListener('keyup',e=>release(mapKey(e.code)));
for(let [k,b] of bindings){
  b.addEventListener('pointerdown',e=>{
    e.preventDefault();b.setPointerCapture(e.pointerId);press(k);
  });
  b.addEventListener('lostpointercapture',()=>release(k));
  b.addEventListener('click',e=>{if(!e.detail){press(k);release(k)}});
  b.oncontextmenu=e=>e.preventDefault();
}
for(let btn of document.querySelectorAll('button'))btn.addEventListener('click',e=>{if(e.detail)btn.blur()});
function blurPause(){
  clearKeys();if(!paused&&['intro','fight','end'].includes(stage))togglePause();
}
window.addEventListener('blur',blurPause);
document.addEventListener('visibilitychange',()=>{if(document.hidden)blurPause()});

// Inputs start actions only when the boxer is free. Stamina recovers after a brief delay.
function free(f){return !f.move&&f.stun<=0&&f.slip<=0}
function act(f,key){
  if(!free(f))return false;
  const dodge=key==='Space',heavy=key==='KeyK',cost=dodge?17:heavy?26:11;
  if(dodge&&f.slipWait>0)return false;
  if(f.energy<cost){f.low=.3;return false}
  f.energy-=cost;f.regen=.54;f.block=false;
  if(dodge){
    f.slip=.32;f.slipWait=.82;noise(.17,950,.43);
  }else{
    f.move={heavy,elapsed:0,wind:heavy?(f.id ? .42 : .31):(f.id ? .17 : .105),back:heavy?.315:.16,
       spent:false,shorten:0};
  }
  return true;
}
function playerInput(dt){
  pollCharge();
  if(buffer){
    if(act(red,buffer.key)){
      if(buffer.woundUp)red.move.elapsed=.145;
      buffer=null;
    }else if((buffer.left-=dt)<=0)buffer=null;
  }
  red.block=free(red)&&(mouseGuard||held.has('KeyL'));
  bindings.get('KeyJ').classList.toggle('held',held.has('KeyJ')||!!red.move&&!red.move.heavy||mouseDownAt!==null&&!red.charge);
  bindings.get('KeyK').classList.toggle('held',held.has('KeyK')||!!red.move?.heavy||red.charge>0);
  return Number(held.has('KeyD'))-Number(held.has('KeyA'));
}
// React to completed punches and visible wind-ups, never to mouse/keyboard events.
function cpu(dt){
  const f=blue,gap=f.x-red.x,d=brain;
  if(d.replyWindow>0){
    d.replyWindow-=dt;
    // Only learn from a punch that has already been thrown after a block.
    if(red.move?.spent){
      d.replies=Math.min(3,d.replies+1);
      d.replyWindow=0;
    }else if(d.replyWindow<=0)d.replies=Math.max(0,d.replies-1);
  }
  const patient=red.guardAge>.32||d.replies>=2;
  for(const key of ['wait','guard','rest','counter','pursue','follow','anticipate'])d[key]-=dt;
  f.block=false;
  if(!free(f))return 0;
  const tired=red.energy<18;
  const jabHabit=d.repeat>=2&&d.last===false;
  if(d.counter>0&&gap<95&&f.energy>=11){
    if(act(f,'KeyJ')){
      f.move.wind=.12;f.move.counter=true;f.move.back=.12;
      d.counter=d.bait=0;d.wait=.31;d.rest=.41;d.guard=0;
      return 0;
    }
  }
  // After seeing repeated jabs, sometimes show an opening, then close
  // it on a fixed beat. A delayed punch can still catch the recovery.
  if(d.bait>0&&d.guard<=0){
    d.bait-=dt;
    if(d.bait<=0){
      d.guard=.21;
      d.wait=.23;
    }else return 0;
  }
  // Vary the answer to a visible wind-up. A slip commits to a short pursuit.
  if(red.move?.heavy&&!red.move.spent&&red.move.elapsed>.185&&d.seen!==red.move&&gap<115){
    d.seen=red.move;
    const roll=Math.random();
    if(roll<.22&&f.energy>=36&&act(f,'Space')){
      d.pursue=.65;d.guard=0;return 0;
    }
    if(roll<(d.last&&d.repeat>=2 ? .94 : .82)&&f.energy>=16)d.guard=.29;
  }
  if(d.pursue>0&&d.guard<=0&&f.energy>=11){
    if(gap>93)return -1;
    d.pursue=0;
    act(f,'KeyJ');d.rest=.59;d.wait=.40;
    return 0;
  }
  if(d.follow>0&&gap<94&&d.guard<=0&&f.energy>=11){
    d.follow=0;
    act(f,'KeyJ');f.move.followUp=true;d.wait=.46;d.rest=.66;
    return 0;
  }
  // Read the rhythm of repeated jabs while closing distance.
  if(!tired&&jabHabit&&gap<108&&d.wait<=0&&d.guard<=0&&f.energy>=18&&Math.random()<.38){
    if(!patient&&Math.random()<.6){d.bait=.075;return 0}
    d.guard=.20+Math.random()*.20;
    d.wait=d.guard+.04;
    d.walk=gap>84?-1:0;
  }
  // Guard the expected return punch after a missed or blocked combination.
  if(d.anticipate>0&&gap<110&&f.energy>=9)d.guard=Math.max(d.guard,d.anticipate);
  if(d.wait<=0){
    d.wait=.07+Math.random()*.08;
    d.walk=0;
    if(f.energy<11){d.rest=.23;d.guard=0}
    else if(!tired&&f.energy<34&&gap<105){d.rest=.2}
    if(d.rest>0)d.walk=gap<115&&f.energy<34&&f.x<463?1:0;
    else if(gap>93)d.walk=-1;
    else if(d.guard<=0){
      const roll=Math.random();
      const probeChance=tired ? .10 : patient ? (d.replies>=2 ? .64 : .42) : jabHabit ? .40 : .19;
      if(f.energy>=24&&d.probeCount<4&&roll<probeChance){
        // Commit to a compact jab and its exit before seeing the reply.
        act(f,'KeyJ');
        f.move.probe=Math.random()<.77?'cover':'slip';
        f.move.back=.068;
        d.probeCount++;
        d.wait=.25;d.rest=.37;
      }else if(jabHabit&&tired&&roll<.68){
        if(act(f,'KeyJ')){d.wait=.46;d.rest=.5}
      }else if(roll<(jabHabit ? .18 : .16)){d.guard=.23;d.wait=.23}
      else if(roll<(jabHabit ? .29 : .27)&&f.x<455){d.walk=1;d.wait=.20}
      else{
        const power=f.energy>=26&&(Math.random()<(jabHabit ? .12 : .28)||guardTired(red)||tired&&red.block);
        d.probeCount=0;
        if(act(f,power?'KeyK':'KeyJ')){
          if(!power)f.move.wind=.135+Math.random()*.035;
          else if(patient&&f.energy>=10&&Math.random()<.48){
            // When leaning on a prolonged guard, plan a shorter exit.
            // A dodged heavy still has its full recovery.
            f.move.coverOnBlock=true;
          }
          d.rest=(power ? .75 : .39)+Math.random()*.18;
          d.wait=d.rest-.16;
        }
      }
    }
  }
  f.block=free(f)&&d.guard>0;
  return d.walk;
}
function updateBoxer(f,dir,dt){
  for(let k of ['stun','brace','slip','slipWait','regen','comboTime','low'])f[k]=Math.max(0,f[k]-dt);
  if(!f.comboTime)f.combo=0;
  // Briefly dropping the guard does not clear the fatigue of holding it.
  f.guardAge=clamp(f.guardAge+dt*(f.block?1:-1.5),0,1);
  const recovery=!f.block?28:guardTired(f)?4:17;
  if(!f.regen&&!f.move)f.energy=Math.min(100,f.energy+dt*recovery);
  f.v=free(f)?dir*(f.block?41:f.id?85:118):0;
  if(f.v)f.walk+=dt*16;
  if(f.slip>.12)f.v=-f.dir*146;
  if(f.move){
    let m=f.move;
    m.elapsed+=dt;
    // The step closes distance, never the length of the arm.
    if(m.elapsed>=m.wind-.1&&m.elapsed<m.wind)
      f.v=f.dir*(m.heavy?222:155);
    if(m.elapsed>=m.wind+m.back+(m.probe ? .012 : .065)){
      f.move=null;
      if(m.probe){
        if(m.probe==='slip'&&f.slipWait<=0&&f.energy>=30&&act(f,'Space')){
          brain.pursue=.65;
        }else brain.guard=.19+Math.random()*.17;
      }
    }
  }
  f.x+=(f.v+f.push)*dt;
  f.push*=Math.exp(-14*dt);
}
function separate(){
  red.x=Math.max(62,red.x);blue.x=Math.min(482,blue.x);
  if(blue.x-red.x<72){
    red.x=clamp((red.x+blue.x-72)*.5,62,410);
    blue.x=red.x+72;
  }
  red.tuck=blue.tuck=clamp((89-(blue.x-red.x))/4,0,5);
}
function flash(x,y,str,color){
  effects.push({type:'word',x,y,str,color,age:0,life:.52});
}
function sparks(x,y,blocked,power){
  const colors=blocked?['#d5ffff','#5cdfff',paper]:['#fff6ba','#ffdb35','#ff7032',paper];
  for(let i=0;i<(power?22:13);i++){
    let a=Math.random()*Math.PI*2,v=65+Math.random()*125;
    effects.push({type:'spark',x,y,dx:v*Math.cos(a),dy:v*Math.sin(a),
      color:colors[i%colors.length],age:0,life:.13+Math.random()*.17});
  }
  effects.push({type:'burst',x,y,power,blocked,age:0,life:.082});
}
function guardTired(f){return f.guardAge>.55}
function guardCost(f,heavy){
  if(guardTired(f))return heavy?24:10;
  return heavy?16:6;
}
function connect(attacker,defender){
  const m=attacker.move;
  if(!m||m.spent)return;
  const gap=blue.x-red.x;
  // Stop on the outside of raised gloves, not at the defender's face.
  const cost=guardCost(defender,m.heavy);
  m.guarded=defender.block&&defender.energy>=cost;
  const reach=m.heavy?27:25;
  const contact=gap/2-(m.guarded?22:15);
  m.shorten=clamp(reach-contact,0,reach-14);
  if(m.elapsed<m.wind)return;
  m.spent=true;
  const heavy=m.heavy;
  if(attacker.id&&!m.counter&&!m.probe){
    const habit=brain.repeat>=2&&brain.last===false;
    const recovery=m.back+.065;
    if(!heavy&&!m.followUp&&attacker.energy>=25&&Math.random()<.53){
      brain.follow=recovery+.15;
    }else if(phaseTime>1&&gap<=105&&Math.random()<(red.block ? .38 : habit ? .12 : .06)){
      brain.anticipate=recovery+.17;
    }
  }
  if(defender.slip>.05&&gap<129){
    noise(.13,1200,.5);flash(defender.x,118,'DODGE','#abfaff');return;
  }
  if(gap>(heavy?85:80)){noise(.13,1200,.44);return}
  const blocked=m.guarded;
  if(defender.block){
    defender.energy=Math.max(0,defender.energy-cost);defender.regen=.26;
  }
  if(defender.id){
    brain.repeat=brain.last===heavy?brain.repeat+1:1;
    brain.last=heavy;
  }
  if(blocked){
    defender.brace=.12;
    if(attacker.id){
      brain.replyWindow=.52;
      if(m.coverOnBlock){
        m.back=.14;
        brain.anticipate=.47;
      }
    }
    attacker.regen=.58;
    attacker.energy=Math.max(0,attacker.energy-5);
    if(defender.id){
      const counterChance=(brain.replies||brain.repeat>=2) ? .94 : .78;
      if(Math.random()<counterChance)brain.counter=.17;
    }
    flash(defender.x,112,'BLOCK','#abfaff');
    tone(340,120,.095,.09,'triangle');noise(.1,3500,.68);
  }else{
    if(defender.block)flash(defender.x,113,'BREAK!','#ffbd46');
    defender.stunTime=defender.stun=defender.block?.55:heavy?.34:.189;
    defender.bigHit=heavy||defender.block;
    if(!defender.id&&mouseDownAt!==null)cancelCharge();
    const damage=heavy?18:m.counter?13:attacker.energy<12?6:8;
    defender.hp=Math.max(0,defender.hp-damage);
    if(defender.move&&!defender.move.spent){
      defender.energy=Math.min(100,defender.energy+(defender.move.heavy?18:7));
      defender.regen=.18;
    }
    defender.move=null;defender.block=false;defender.combo=0;
    attacker.combo++;attacker.comboTime=.96;
    if(attacker.combo>1)flash(attacker.x,103,attacker.combo+' HIT','#ffde52');
    if(defender.id){
      brain.wait=.04;
      brain.rest=brain.follow=brain.anticipate=brain.pursue=brain.bait=0;
      if(defender.energy>10&&Math.random()<(brain.repeat>=2 ? .93 : .54)){
        brain.guard=defender.stun+(brain.repeat>=3&&!heavy ? .46 : .38);
        if(!heavy&&brain.repeat>=2&&Math.random()<.65)brain.bait=.07;
      }
    }
    tone(heavy?143:214,40,.16,.3,'triangle');noise(heavy?.19:.12,heavy?1850:2900,1.15);
  }
  defender.push=attacker.dir*(blocked?74:heavy?396:168);
  freeze=blocked?.032:heavy?.09:.056;shake=blocked?1:heavy?4:2;
  sparks(defender.x-attacker.dir*(blocked?30:19),168,blocked,heavy);
}

function conclude(){
  win=red.hp===blue.hp?null:red.hp>blue.hp?red:blue;
  if(win)win.wins++;
  for(const f of [red,blue]){
    f.move=null;f.block=false;f.slip=0;f.stun=0;f.v=0;
    if(!f.hp){f.fall=.001;f.bigHit=true;f.fallX=f.x}
  }
  effects=effects.filter(e=>e.type!=='word');change('end');
  if(timer===0)bell();else tone(158,42,.57,.22,'sawtooth');
}
function step(dt){
  if(paused)return;
  if(freeze>0){freeze-=dt;return}
  time+=dt;phaseTime+=dt;
  if(stage==='ready'||stage==='result')return;
  shake=Math.max(0,shake-34*dt);
  for(let f of [red,blue]){
    f.trail=Math.max(f.hp,f.trail-dt*38);
    if(f.fall){
      const prev=f.fall;
      f.fall+=dt;
      const slide=clamp((f.fall-.09)/.46,0,1);
      f.x=f.fallX+(clamp(f.fallX-7*f.dir,94,450)-f.fallX)*slide;
      if(prev<.55&&f.fall>=.55){
        tone(98,39,.22,.24,'triangle');noise(.155,840,.73);shake=1.7;
        for(let i=0;i<12;i++){
          const dir=i%2?1:-1;
          effects.push({type:'spark',x:f.x+dir*22-f.dir*15,y:234,
            dx:dir*(45+Math.random()*70),dy:-16-Math.random()*39,
            age:0,life:.14+Math.random()*.09,color:'#dac7be'});
        }
      }
    }
  }
  effects=effects.filter(e=>(e.age+=dt)<e.life);
  if(stage==='intro'){
    if(phaseTime>=.82){bell();change('fight')}
  }else if(stage==='fight'){
    const left=playerInput(dt),right=cpu(dt);
    updateBoxer(red,left,dt);updateBoxer(blue,right,dt);
    separate();
    // Earlier impact wins if two punches land on the same simulation tick.
    if(blue.move&&red.move&&blue.move.elapsed-blue.move.wind>red.move.elapsed-red.move.wind){
      connect(blue,red);connect(red,blue);
    }else{connect(red,blue);connect(blue,red)}
    timer=Math.max(0,timer-dt);
    if(!red.hp||!blue.hp||!timer)conclude();
  }else if(stage==='end'&&phaseTime>(decided() ? .78 : 2.05)){
    if(decided()){
      change('result');
      (win===red?[390,520,660,780]:[392,330,262,196]).forEach((n,i)=>tone(n,n,.27,.06,'triangle',.12*i));
    }else{
      resetRound(false);change('intro');
    }
  }
}
function effectsLayer(){
  for(let e of effects){
    const u=e.age/e.life;
    if(e.type==='word'){
      words(e.str,e.x,Math.round(e.y-u*15),2,e.color,2);
    }else if(e.type==='spark'){
      const x=e.x+e.dx*e.age,y=e.y+e.dy*e.age+e.age*e.age*210;
      line(x,y,x-e.dx*.044*(1-u),y-e.dy*.044*(1-u),e.color,u<.5?2:1);
    }else{
      const star=(radius,c)=>{
        let points=[];
        for(let i=0;i<20;i++){
          const s=i%2===0?radius:radius*.34,a=i*Math.PI/10;
          points.push(Math.round(e.x+s*Math.cos(a)),Math.round(e.y+s*Math.sin(a)));
        }
        poly(c,...points);
      };
      const size=(1-u)*(e.power?21:14);
      star(size,e.blocked?'#5ac7ff':'#ff8730');star(size*.77,e.blocked?'#c5ffff':'#ffe23e');star(size*.49,'#fff');
    }
  }
}
function paint(){
  if(stage==='result'){r(0,0,544,288,'#000');return}
  g.save();
  if(shake){
    r(0,0,544,288,ink);
    g.translate(Math.round((Math.random()-.5)*shake*2),Math.round((Math.random()-.5)*shake));
  }
  drawWorld(time);
  for(let f of [red,blue]){
    const x=Math.round(f.x);
    const down=clamp((f.fall-.16)/.4,0,1);
    oval(x-f.dir*15*down,234,Math.round(43+25*down),6,'#21183fb0');
    oval(x-f.dir*16*down,234,Math.round(31+29*down),4,'#1e173ec9');
    if(f.slip>.06)for(let i=0;i<4;i++)r(x+(f.dir===1?29:-58),162+i*15,29-i*4,1,'#fff6cda0');
    if(f.charge>0){
      r(x-15,113,30,5,ink);r(x-14,114,28*f.charge,3,'#ffdd56');
    }
    if(f.move?.heavy&&!f.move.spent&&f.move.elapsed>.11){
      const a=Math.round(f.move.elapsed*20)%3;
      for(let j=-1;j<=1;j++)
        line(x+5*j,126,x+10*j,117+a-j*j*3,'#ffdf50',2);
    }
  }
  const front=red.move&&(!blue.move||red.move.elapsed-red.move.wind>blue.move.elapsed-blue.move.wind);
  fighter(front?blue:red,time);fighter(front?red:blue,time);
  effectsLayer();
  g.restore();
  hud(red,blue,timer,round,stage==='ready');
  if(red.low>0)words('LOW',198,45,1,'#fff570',1);
  if(stage==='intro')words('ROUND '+round,272,88,4,'#fff9cc',3,'center',.66,'#ffbf37');
  if(stage==='fight'&&phaseTime<.45)words('FIGHT!',272,87,5,'#fff065',3,'center',1,'#ff982b');
  if(stage==='end'){
    const title=timer===0?'TIME UP':'K.O.';
    words(title,272,68,5,'#fff57c',3,'center',1,'#ff9c2d');
    if(win===blue){mofuName(205,113);words('WINS',293,113,2,paper,2,'left')}
    else words(win?'rrm WINS':'DRAW',272,113,2,paper,2);
  }
  if(paused){
    r(0,0,544,288,'#0e0b29a6');
    words('PAUSE',272,96,5,'#fff594',3,'center',.75,'#ffac38');
    if(stage!=='ready'){
      words('rrm',221,149,2,'#ff695e',2,'right');
      words(red.wins+' - '+blue.wins,272,145,3,paper,2);
      mofuName(319,149);
    }
  }
}
resetRound(true);change('ready');
let last=performance.now(),bank=0;
function frame(now){
  bank+=clamp((now-last)/1000,0,.1);last=now;
  while(bank>=1/120){step(1/120);bank-=1/120}
  paint();requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
