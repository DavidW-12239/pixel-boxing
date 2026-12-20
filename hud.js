
const portraits=[0,1].map(id=>Object.fromEntries(['','flinch','crush','recover','out'].map(face=>[face,bitmap(38,38,()=>{
  let p=kits[id];r(0,0,38,38,p.d);
  for(let i=0;i<38;i++)r(i,0,1,37-i,p.m);
  for(let i=0;i<5;i++)line(-10+10*i,0,-1+10*i,16,p.c,3);
  g.translate(id?15:16,id?-11:-10);g.scale(2,2);
  head(id,0,false,face,false);
  glove(id?12:10,26,id,true);
  glove(id?-8:-6,26,id);
})])));
Object.assign(letters,{r:[0,0,27,31,24,24,24],m:[0,0,26,31,21,21,21],o:[0,0,14,27,27,27,14],f:[7,12,12,31,12,12,12],u:[0,0,27,27,27,27,15]});
logo();
function mofuName(x,y){
  g.save();
  g.font='900 16px "Microsoft YaHei", "PingFang SC", sans-serif';
  g.textBaseline='middle';g.lineJoin='round';g.lineWidth=4;g.strokeStyle=ink;
  g.strokeText('犬绒',x,y+8);
  g.fillStyle=paper;g.fillText('犬绒',x,y+8);
  g.restore();
  words('Mofu',x+34,y,2,paper,2,'left',0,'#fff2d6');
}
function bars(f){
  const id=f.id;
  g.save();
  if(id){g.translate(544,0);g.scale(-1,1)}
  const p=kits[id];
  r(13,12,44,46,ink);r(15,14,40,40,p.h);g.drawImage(portraits[id][reaction(f)],16,15);
  r(14,55,42,1,p.d);
  // Sloped ends follow the health and stamina meters.
  poly(ink,55,26,241,26,233,44,55,44);
  poly('#fff1cf',57,28,238,28,232,41,57,41);
  poly('#39243d',57,29,236,29,231,40,57,40);
  for(let y=0;y<11;y++){
    const len=179-Math.floor(y*.45);
    r(57,29+y,len*f.trail/100,1,'#fff6c1');
    r(57,29+y,len*f.hp/100,1,y===0?p.w:y<3?p.h:y<7?p.c:y<10?p.m:p.d);
    for(let i=1;i<10;i++)r(57+Math.round(17.9*i)-Math.floor(y*.45),29+y,1,1,'#20122b55');
  }
  poly(ink,54,43,188,43,184,52,54,52);
  for(let i=0;i<5;i++){
    r(57,45+i,127-Math.floor(i*.5),1,'#4c3654');
    r(57,45+i,(127-Math.floor(i*.5))*f.energy/100,1,f.low>0?'#ff6565':f.block&&guardTired(f)?(i===0?'#ffd67a':'#ff8239'):i===0?'#fffbb5':i===4?'#e68626':'#ffda39');
  }
  for(let i=0;i<2;i++){
    const x=226-i*12;
    poly(ink,x,44,x+5,49,x,54,x-5,49);
    poly(i<f.wins?'#ffe44e':'#73607e',x,46,x+3,49,x,52,x-3,49);
  }
  g.restore();
  if(id)mofuName(402,9);
  else words('rrm',62,5,2,paper,2,'left',0,'#fff2d6');
}
function hud(a,b,timer,round,ready){
  bars(a);bars(b);
  words('ROUND '+round,272,10,1,'#ffeb70',1);
  words(String(Math.ceil(timer)).padStart(2,'0'),272,22,4,timer<=10?'#ff674a':paper,2,'center',0,timer<=10?'#fd4340':'#f3dacf');
  if(ready){
    for(let f of [a,b]){
      const x=Math.round(f.x),y=96+Math.round(1.4*Math.sin(time*4)),c=f.id?'#399dff':'#ff4147';
      words(f.id?'CPU':'1P',x,y,2,c,2);
      poly(ink,x-7,y+18,x+8,y+18,x,y+26);
      poly(c,x-4,y+19,x+5,y+19,x,y+24);
    }
  }
}
