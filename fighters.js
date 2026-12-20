'use strict';
const kits=[
  {'#':'#171329',d:'#771831',m:'#c72238',c:'#f43741',h:'#ff7760',w:'#ffdbad',W:'#fff5e7',a:'#fda957',b:'#f2c39e',s:'#c45d3f',t:'#ff9857',f:'#ffbe77',l:'#ffdc99',u:'#903a37',k:'#21192c',n:'#3a2637',p:'#68404a',q:'#a5554a',z:'#9792ac'},
  {'#':'#13132c',d:'#202464',m:'#2244b5',c:'#2481ef',h:'#63caff',w:'#b4f6ff',W:'#fff7e8',a:'#fead3c',b:'#e1af92',s:'#883c36',t:'#c76440',f:'#e8884a',l:'#ffc16d',u:'#612637',k:'#9b432b',n:'#dc712a',p:'#ffae30',q:'#ffe45c',z:'#8584a8'}
];
const blackHair=[
'...........##.....##.....',
'.....##...#nk#..##pk#....',
'.....#p###pnkn##ppnk#..##',
'..#..#npnppnknnppnkn###n#',
'..#k##nnpnnnnppnnknnnpnk#',
'..#knnknnnkknnnknknkknn#.',
'...#knnknkkkkknknkkkkk#..',
'..#pnnkkkkkkkkkkkkkkknn#.',
'.#nnkkkknnnkknkkknnkkkk#.',
'###kkkknkkkkkkkkkkkkkkk##',
'.#nkkkkmmcccchhhhhhcccc#.',
'..#kkkcmccchhhccccccmm#..',
'.#kkkdmccmcccmccmmmmm#...',
'..#kkkknkkmmmkkmmk###....',
'..#kkknk#kk##k##k#.......',
'...#kkk#.#k#..#.#........',
'..#k##k#..#..............',
'..##..#..................'];
const mofu={
 '#':'#171329',k:'#412338',n:'#775061',p:'#b28486',q:'#d9afa6',e:'#ffe1cb',
 d:'#7c2144',m:'#c6356b',c:'#ff6590',h:'#ffacc2',w:'#ffe6e4',W:'#fffdf6',
 s:'#c96983',t:'#ffadbe',f:'#ffdbdd',l:'#fff8fb',z:'#c29ab4',u:'#a55968',
 b:'#3977dd',B:'#7ee3ff',a:'#d87c27',A:'#ffe577'
};
function mofuHead(blink,face,attack,t,fling=0){
  // Both boxers use the same one-pixel outline and a 24-pixel head.
  const p=mofu;
  sprite(-13,-1,[
    '.........###.###..........',
    '......###WhW#WhW###.......',
    '.....#WhWWWWWWWWWhW#......',
    '....#WWWzzeeeeezzWWW#.....',
    '...##WzpqeeqqqqeqpzW###...',
    '..#qqppqqqqqqqqqqqqpqe#...',
    '.#qqppqqqqpqqqqqpqqqqpq#..',
    '.#ppnpqqeeqqqqqqqeeqppn#..',
    '.#npnpqqqqeeeeeeeqqqpn#...',
    '..#npqqqqqqqqqpqqpqqpn#...',
    '..#npqqqqpqqqqpqqpqqpp#...',
    '..#npqqqpqqqqpqqpnqqpp#...',
    '..#npqqqpqqqqpqqnnqqnp#...',
    '..#npqqppqqqppqpnkqpnn#...',
    '..#npqqpnqqpnpqpkfnpkn#...',
    '..#npqqpnpnffnpnfffknk#...',
    '..#npqqpknffwffwwwwwwf#...',
    '..#npqqpnwwwwwwwwwwwwf#...',
    '..#npqqpnwwwwwwwwwwwww#...',
    '..#npqqpnwwwwwwwwwwwwh#...',
    '..#nppqpnthwwwwwwwwwhf#...',
    '..#npqqpnkfwwwwwwwwww#....',
    '..#npqppnnkfwwwwwwww#.....',
    '..#npppnnnnkfffffff#......',
    '...#ppnnnnnn#######.......',
    '....#nnn###...............'],p);
  // The far ear is slightly foreshortened and trails the nearer one.
  const flop=Math.round(Math.sin(t*6)*.82)-fling;
  const tip=Math.round(Math.sin(t*6-.72)*1.1)-fling;
  sprite(7,4+tip,[
    '.####..','#qeeq#.','pqqqqp#','npqqpp#','.npppn#','..npn#.','...n#..','....#..'],p);
  sprite(-15,3+flop,[
    '...######.','..#qeeeeq#','.#eqqqqqp#','#qqqqqqpn#','#pqqqppn#.','#ppqppn#..','.#pppn#...','.#npn#....','..#n#.....','...#......'],p);
  sprite(-10,5+flop,['WW.WW','hWWhh','.m.m.'],p);
  sprite(-9,9,['W.W','WWW','.h.'],p);
  sprite(0,9,['W...W','WWWWW','z...z'],p);
  if(face==='crush'||face==='flinch'){
    r(-5,14,14,5,p.w);
    sprite(-5,14,[
      '##..........##',
      '.###......###.',
      '...##....##...',
      '.###......###.',
      '##..........##'],p);
    r(-5,19,3,1,p.h);r(6,19,2,1,p.h);
  }else if(blink||face==='recover'||face==='out'){
    sprite(-4,15,['....k','####.'],p);
    r(4,16,4,1,ink);
  }else{
    sprite(-5,14,['k#####','.Wb#Wk','.WB#bk','..BBb.'],p);
    sprite(4,14,['####','Wa#W','WA#a','.AAa'],p);
  }
  if(face==='crush')sprite(0,19,['.##.','#dd#','#ch#','.##.'],p);
  else if(face==='flinch')sprite(0,19,['.###','#WW#'],p);
  else if(face==='recover'||face==='out')sprite(1,20,['kkk','..k'],p);
  else if(attack)sprite(1,19,['###','#c#'],p);
  else r(1,19,3,1,p.k);
}
function mofuBack(t,bob,lean,fling,step){
  g.save();g.translate(Math.round(lean*.66),bob);
  // The far bunch sits behind the cheek. Both locks follow the turn,
  // with offset timing so the tips settle a little after the head.
  const drift=Math.round(Math.sin(t*5)*1.2+step*2+fling*1.5);
  const flick=Math.round(Math.sin(t*5+.8)*1.25+step*1.5+fling);
  poly(ink,6,7,10,5,13,8,14,14,16+flick,25,16+flick,36,14+flick,32,
      12+flick,40,8,34,7,23);
  poly(mofu.p,8,7,10,6,12,8,13,15,15+flick,26,15+flick,33,
      14+flick,29,12+flick,37,9,32,8,18);
  poly(mofu.q,10,8,12,9,12,15,14+flick,26,12+flick,32,11,21);
  line(11,12,12,16,mofu.e);
  // Near ponytail with split ends and a shadow from the folded ear.
  poly(ink,-13,6,-6,9,0,22,-3,37,-9+drift,42,-10+drift,38,-15+drift,45,-14+drift,40,-19+drift,43,-18+drift,25,-16,10);
  poly(mofu.n,-13,7,-7,10,-2,23,-5,35,-8+drift,40,-10+drift,35,-14+drift,43,-13+drift,38,-18+drift,41,-17+drift,25,-15,10);
  poly(mofu.p,-14,10,-8,13,-10+drift,33,-13+drift,39,-12+drift,30,-17+drift,39,-16+drift,24);
  poly(mofu.q,-14,11,-11,14,-13+drift,29,-15+drift,35,-15+drift,26);
  line(-14,14,-14,18,mofu.e);
  const y=Math.round(1.55*Math.sin(t*5)-fling*1.3);
  g.translate(Math.round(Math.sin(t*5+.8)*1.5+step-fling),2);
  sprite(-25,18+y,[
   '...#####......',
   '..#WWWWW#.....',
   '.#WWWWWwh#....',
   '#WwwWwwwh#....',
   '#wwwwwwhh#....',
   '#whwwwhhh#....',
   '#whwhhhhc#....',
   '#hhhhhhhc#....',
   '#hhhhhhhc#....',
   '.#hhhhhcc#....',
   '.#hhhhhhcc#...',
   '..#hhhhhhcc###',
   '..#chhhhhhhcc#',
   '...#cchhhhhhc#',
   '....#cccccccc#',
   '.....#mmccccc#',
   '......##mmmmm#',
   '........######'],mofu);
  companion(-26,12+y);
  g.restore();
}
function companion(x,y){
  sprite(x,y,[
    '...#######..',
    '..#WWWWkkk#.',
    '.#kWWWWkkk#.',
    '.#kWkWkWkk#.',
    '..#WWhWW##..',
    '...#cWhc#...',
    '..#W####W#..'],mofu);
  sprite(x-3,y-7,['.....#####..','..###hhWW#..','.#hWW#..W#..','#hW...hWh#..','#W.hWWh##...','.Whh###.....'],mofu);
}
// The jacket falls from the shoulders in two open panels. Leave the
// centre clear all the way down so neither hem bridges the legs.
const panel=[
  '....######.',
  '...#hhwhhc#',
  '...#hwhhhc#',
  '..#hwhhhcm#',
  '..#hwhhhcm#',
  '..#hwhhhcm#',
  '.#hhhwhcm#.',
  '.#hhwhhcm#.',
  '.#hwhhhcm#.',
  '#chwhhhcm#.',
  '#hhwhhhcm#.',
  '#Whhhhhcm#.',
  '#wWWWhhcm#.',
  '.#zwWWWwc#.',
  '..##zhWW#..',
  '....####...'];
function wrap(x,y,swing,p){
  for(const side of [-1,1]){
    g.save();g.translate(x,25+y);g.scale(side,1);
    sprite(-15+side*swing,0,panel,p);
    g.restore();
  }
}
// Each row belongs to a continuous outline from collar to thigh.
// Row 5 is centred on the shoulders and row 16 on the pelvis.
const trunks=[
  '.......######.......',
  '.....##ussttt##.....',
  '...##stuusssttf##...',
  '..#stffttttfffffl#..',
  '.#stllfffttffflfff#.',
  '.#stffffftffffffff#.',
  '.#ustffftsttfffftt#.',
  '..#usttssutttttst#..',
  '...#ussstttstfft#...',
  '...#uustfffttfft#...',
  '...#uusttttstttt#...',
  '...#zWWWWWWWWWWW#...',
  '..#zzWWWkwwkWWWzz#..',
  '..#dmmcckwwkccccc#..',
  '..#dmWcccmmmccchc#..',
  '.#ddmWhcccmccmccc#..',
  '.#dmmWcccmmdmccccc#.',
  '.#dmcWhcmmd#dmmccm#.',
  '#dmmcccmmd#.#dmmmmm#',
  '#zWWWWWWz#..#zWWWWz#',
  '.########....######.'];
const playsuit=[
  '.......######.......',
  '......#hhhwwh#......',
  '....##WhWWWWWWh##...',
  '...#WWWhWcccWWhWW#..',
  '..#WhWWhWWhhWWhWWh#.',
  '..#whWWWWWWWWWWWwh#.',
  '...#hhWWWWWWWWWwh#..',
  '...#zhhWWWWWWWWw#...',
  '...#zhhWWWWWWWWw#...',
  '....#zhwWWWWWWww#...',
  '....#zhwWWWWWWWw#...',
  '....#zhwWWWWWWWw#...',
  '....#hhwWWWWWWWh#...',
  '...#zhhwWWWWWWWh#...',
  '...#zhwWWWWWWWWwh#..',
  '...#hhWWWWWWWWWWw#..',
  '...#hhWWWWWWWWWWwh#.',
  '...#hWWWWWWwhWWWwh#.',
  '...#hwWWWhzzhWWWwh#.',
  '...#whhhh#..#hhhhw#.',
  '....#####....#####..'];
const torsos=[trunks,playsuit].map((rows,id)=>bitmap(20,rows.length,()=>{
  sprite(0,0,rows,id?mofu:kits[0]);
}));
function drawTorso(id,chestX,chestY,hipX,hipY,seated=false){
  const tex=torsos[id],height=hipY-chestY;
  for(let y=-5;y<=height+(seated?0:4);y++){
    // Shorten the abdomen when the knees bend, keep the hems intact.
    const row=y<2 ? y+5 : y>=height-5 ? y-height+16 :
        7+Math.round((y-2)*4/(height-7));
    const t=Math.min(1,Math.max(0,(y-1)/(height-4)));
    const left=Math.round(chestX+(hipX-chestX)*t)-10;
    g.drawImage(tex,0,row,20,1,left,chestY+y,20,1);
  }
}
function head(id,t,blink,face,attack,fling=0){
  const hurt=!!face;
  if(id)return mofuHead(blink,face,attack,t,fling);
  const pal=kits[id];
  if(!id&&face!=='out'){
    const sw=Math.round(Math.sin(t*6)*1.5);
    poly(ink,-8,9,-16,11,-23,8+sw,-20,12+sw,-23,14+sw,-16,15,-8,13);
    poly(pal.c,-10,10,-16,12,-21,10+sw,-19,12+sw,-21,13+sw,-16,14,-10,12);
    poly(ink,-9,11,-14,14,-17,18-sw,-21,21-sw,-15,21-sw,-10,16,-8,15);
    poly(pal.m,-10,13,-14,15,-17,19-sw,-19,20-sw,-15,20-sw,-11,16);
  }
  if(!id&&face==='out'){
    poly(ink,-7,10,-17,14,-15,16,-18,20,-8,15);
    poly(pal.c,-8,11,-15,14,-13,16,-16,18,-8,14);
  }
  sprite(-10,6,[
'.....#############..',
'...##uttttttfffffl#.',
'..#uuttttfffffffll#.',
'.#uutttfffffffffll#.',
'.#usttffffffffffff#.',
'.#ustttttffffftttf#.',
'.#usssstttttfttttf#.',
'.#usssttuffffftfff#.',
'.####sttfuufffffu##.',
'#tfts#tfbb##ffff#W#.',
'#tllsttfbWWW#fff#W#.',
'#stuttfflWWW#fftlW##',
'.#stsftffllfffsttlf#',
'..##ussttfffffffll#.',
'....#uusttffffffff#.',
'.....##usstffffft#..',
'.......##usstttt#...',
'.........#######....'],pal);
  if(face==='crush'||face==='flinch'){
    r(-4,14,13,5,pal.f);
    sprite(-4,14,['##.........##','.###.....###.','...##...##...','.###.....###.','##.........##'],pal);
  }else if(hurt||blink){
    r(-3,15,7,4,pal.f);r(6,15,3,4,pal.f);
    line(-2,16,2,17,ink);r(-2,18,4,1,ink);line(6,17,8,16,ink);
  }else{
    r(1,16,2,3,ink);r(7,16,1,3,ink);
    r(-3,14,2,1,ink);r(-1,15,3,1,ink);r(2,16,2,1,ink);
    r(8,14,1,2,ink);r(7,15,2,1,ink);
  }
  r(2,20,4,1,ink);
  if(face==='crush')sprite(1,19,['.###.','#uuu#','#ccc#','.###.'],pal);
  else if(hurt||attack){r(2,20,5,2,ink);r(3,20,3,1,paper)}
  sprite(-13,0,blackHair,pal);
}
const gloveImages=[kits[0],mofu].map(p=>bitmap(14,13,()=>sprite(0,0,[
'....#######...',
'..##hhhhhcc#..',
'.#hhwwwhhhcc#.',
'.#hwWhhccchc#.',
'#chwhcccccchc#',
'#chhccccccccm#',
'#cccccccccccm#',
'#mmcccccmmmmm#',
'#dmmcccmmmmd#.',
'.#dmmmmddddd#.',
'.#mmdddmmdd#..',
'..#ccmmddd#...',
'...#######....'],p)));
function glove(x,y,id,flip=false){
  g.save();g.translate(x,y);if(flip)g.scale(-1,1);
  g.drawImage(gloveImages[id],-7,-6);
  if(id)sprite(-3,-2,['..hh..','h....h','..hh..','.hWWh.','.hhhh.'],mofu);
  g.restore();
}
function segment(x,y,X,Y,width,c){
  let a=width>>1;
  line(x-a,y-a,X-a,Y-a,c,width);
}
function leg(x,y,far,p,hipX,hipY,bend){
  const start=hipX+(far?5:-5),knee=Math.round(start*.35+x*.65)+(far?1:0)+Math.round(bend*.26);
  const ky=y-8;
  for(const [width,color] of [[7,ink],[5,p===mofu?p.z:p.s],[3,far?p.t:p.f]]){
    const light=width===3?1:0;
    segment(start+light,hipY,knee+light,ky,width,color);
    segment(knee+light,ky,x+light,y-5,width,color);
  }
  if(p===mofu){
    r(knee-2,ky,5,1,far?p.w:p.W);
    r(knee-1,ky-1,3,1,p.w);
  }
  shoe(x,y,p);
}
function shoe(x,y,p){
  sprite(x-5,y-8,p===mofu?[
    '............',
    '.#WWWWWh#...',
    '.#zcWcc#....',
    '.#hWhchW#...',
    '.#zwhhhWh#..',
    '.#hWWWWWWh#.',
    '#hWWhhcchhW#',
    '#zwhccWWWWh#',
    '#mcchhhhhh#.',
    '.#########..']:[
    '.########.....',
    '.#zzWWWW#.....',
    '.#dccmmc#.....',
    '.#dmccWW##....',
    '.#dmcmmcc##...',
    '#mdmcWWWcch##.',
    '#dmmcccccchhc#',
    '#ddddmmmmmmmd#',
    '#zzWWWWWWWWWW#',
    '.############.'],p);
}
function arm(x,y,X,Y,endX,endY,p,far,outer){
  for(let [w,c] of [[8,ink],[6,p.s],[4,far?p.t:p.f]]){
    segment(x,y,X,Y,w,c);segment(X,Y,endX,endY,w,c);
  }
  if(p===mofu&&outer){
    // Loose sleeves with folded cuffs and a white bow.
    oval(X,Y,5,5,ink);oval(X,Y,4,4,p.s);oval(X,Y-1,4,3,p.t);
    r(X-2,Y-3,3,1,p.h);
    sprite(X-3,Y-1,['Ww..wW','WWwwWW','whwwhw','.h..h.'],p);
  }else r(x-2,y-2,3,2,p.l);
  let wx=Math.round(endX*.68+X*.32),wy=Math.round(endY*.68+Y*.32);
  segment(wx,wy,endX,endY,9,ink);segment(wx,wy,endX,endY,7,p.d);
  segment(wx,wy,endX,endY,5,p.W);
}
function reaction(f){
  if(f.fall)return f.fall<.18?'crush':'out';
  if(f.stun<=0)return '';
  if(f.stun<f.stunTime*.24)return 'recover';
  return f.bigHit?'crush':'flinch';
}
// Two links in local sprite pixels. A glove can never be further away
// than the sum of the arm segments, even for a whiff at full extension.
function armPose(x,y,tx,ty,bend=1){
  const dx=tx-x,dy=ty-y;
  const d=Math.max(.01,Math.hypot(dx,dy)),span=Math.min(17,d);
  const nx=dx/d,ny=dy/d,h=bend*Math.sqrt(8.5**2-(span/2)**2);
  return [x,y,Math.round(x+nx*span/2-ny*h),Math.round(y+ny*span/2+nx*h),
          Math.round(x+nx*span),Math.round(y+ny*span)];
}
// Rasterize turning parts before posing them so diagonals retain crisp pixels.
const parts=new Map();
function turn(key,x,y,angle,paint){
  if(!parts.has(key))parts.set(key,bitmap(64,64,()=>{g.translate(32,32);paint()}));
  g.save();g.translate(x,y);g.rotate(angle);
  g.drawImage(parts.get(key),-32,-32);g.restore();
}
function fighter(f,t,outer=true){
  const id=f.id,p=id?mofu:kits[0],dir=id?-1:1;
  g.save();g.translate(Math.round(f.x),132);g.scale(2*dir,2);
  if(f.fall>.10){knockdown(f,p,outer);g.restore();return}
  const step=Math.sin(f.walk),walking=Math.abs(f.v)>12&&!f.move;
  const bob=Math.round(Math.sin(t*6+id*2)*.95);
  const act=f.move,guard=f.block,dodge=f.slip>0;
  const face=reaction(f);
  const hit=f.fall?1:face?Math.min(1,f.stun/(f.stunTime*.62)):0;
  const impactAge=f.fall||f.stunTime-f.stun;
  const recoil=hit*(f.bigHit||f.fall?1:.54)*Math.min(1,.23+impactAge*18);
  const drop=face==='recover'?Math.sin(Math.PI*f.stun/(f.stunTime*.24)):0;
  const brace=f.brace>0?f.brace/.12:0;
  const extend=act?Math.max(0,Math.min(1,(act.elapsed-act.wind+.115)/.115,
      1-(act.elapsed-act.wind-.045)/act.back)):0;
  const power=!!act?.heavy,jab=power?0:extend,cross=power?extend:0;
  const prep=power?Math.sin(Math.PI*Math.min(1,act.elapsed/act.wind)):(f.charge||0);
  const lean=Math.round((cross*6+jab*4)*(act?.guarded?.45:1)-prep*3-recoil*6+drop*2-(dodge?6:0)-brace*2);
  const bend=Math.round(guard?2:dodge?6:drop*4+prep*3);
  const shift=(walking?Math.round(Math.abs(step)*1.8):bob)+bend;
  const sway=Math.round(2*recoil);
  const flick=sway+Math.round(cross+step*(walking?.65:0)-prep*.55);
  const body=Math.round(lean*.72),hipX=Math.round(lean*.34),hipY=(id?35:36)+Math.round(shift*.42);
  if(id){
    mofuBack(t,shift,lean,sway,walking?step:0);
    if(outer)wrap(hipX,hipY-36,Math.round((walking?step:0)-extend),p);
  }
  // A short shuffle. Each boot travels forward while lifted and back
  // underneath the hips during its planted half of the cycle.
  const stride=walking?Math.round(-Math.cos(f.walk)*Math.sign(f.v)*dir*(id?1:2)):0;
  const lift=walking?Math.round(step*2):0;
  const front=id?6:7,rear=id?-7:-9;
  leg(front+stride+Math.round(extend*(id?1:2)),50-Math.max(0,lift)-sway,true,p,hipX,hipY,bend);
  leg(rear-stride+Math.round(cross*(id?2:3)),50+Math.min(0,lift)-Math.round(2*cross),false,p,hipX,hipY,bend);
  g.translate(0,shift);
  const nearHome=id?-5:-4,nearHeight=id?26:25;
  const tuck=f.tuck||0;
  // A straight jab and a rising power hook share the lead arm. The rear
  // hand stays by the cheek, outside the arc of the striking forearm.
  const target=(power?27:25)-(act?.shorten||0);
  const home=id?17:15;
  const farX=guard?10:home-tuck+extend*(target-home+tuck)-prep*3;
  const farY=guard?16:(id?24:22)-extend*(id?7:5)-bob*.6+hit*7+prep*7;
  const far=armPose(body+5+Math.round(2*extend),25-Math.round(2*cross),
      farX+lean*(1-extend),farY);
  const relaxed=1-Math.min(1,extend*1.7);
  far[2]=Math.round(far[2]*(1-relaxed)+((far[0]+far[4])/2+2)*relaxed);
  far[3]=Math.round(far[3]*(1-relaxed)+((guard?25:30)+hit*3+prep*2)*relaxed);
  arm(...far,p,true,outer);
  if(recoil){
    segment(body,23,lean-sway,19,8,ink);
    segment(body,23,lean-sway,19,6,id?'#ffe0cb':p.s);
  }
  drawTorso(id,body,25,hipX,hipY-shift);
  if(id)sprite(body-2,24,['mhWW.WWhm','chhcccWhc','.mhcmchm.','...hWh...'],p);
  const drawFace=()=>{g.translate(0,-12);head(id,face ? .35 : t,(t+id)%4.7<.095,face,extend>.65,flick)};
  if(recoil)turn([id,face,sway].join('-'),lean-sway,12-sway,-Math.round(recoil*3)*.10,drawFace);
  else {g.save();g.translate(lean,12);drawFace();g.restore()}
  glove(far[4],far[5],id,true);
  const shoulder=body-6;
  const nearX=guard?-3:nearHome+lean-2*cross-recoil*4;
  const nearY=guard?18:nearHeight-cross*2-prep*3+bob*.65+recoil*7;
  const near=armPose(shoulder,26,nearX,nearY);
  near[2]=Math.round(body-7-recoil*3);
  near[3]=Math.round((guard?26:31)+recoil*3-cross*2-prep*2);
  arm(...near,p,false,outer);
  glove(near[4],near[5],id);
  g.restore();
}

// Pose landmarks: time, hips, shoulders, head, head angle, near and far
// gloves, then near and far boots. Hips hit the mat before the shoulders.
const collapse=[
  [.10, -3,36, -5,25, -8,11,-14, -15,32,  8,29,  -7,50,  6,48],
  [.19, -5,39, -7,28, -8,15, -4, -18,38,  8,30,  -6,50,  7,50],
  [.29, -5,44, -9,33,-11,21,  2, -22,45,  6,31,  -1,50, 11,50],
  [.37, -4,45,-11,36,-16,24,-17, -22,46,  3,32,   4,50, 13,49],
  [.44, -3,45,-12,39,-20,29,-31, -16,46,  2,32,   7,50, 15,48],
  [.49, -3,45,-13,41,-23,34,-45,  -8,46,  1,33,   9,49, 16,46],
  [.55, -2,45,-14,44,-26,39,-62,   0,47, -2,34,  11,48, 17,45],
  [.61, -2,45,-14,43,-26,37,-60,   1,46, -3,33,  12,48, 17,46],
  [.72, -2,45,-14,44,-26,39,-64,   3,47, -4,34,  13,50, 17,49]
];
function floorPose(seconds){
  const i=collapse.findIndex(row=>row[0]>seconds);
  if(i<0)return collapse[collapse.length-1];
  if(i===0)return collapse[0];
  const a=collapse[i-1],b=collapse[i],u=(seconds-a[0])/(b[0]-a[0]);
  return a.map((n,j)=>Math.round(n+(b[j]-n)*u));
}
function knockdown(f,p,outer){
  const id=f.id,sec=f.fall;
  const [,hx,hy,sx,sy,headX,y,angle,gx,gy,fx,fy,bx,by,ax,ay]=floorPose(sec);
  const x=headX-Math.round(Math.max(0,Math.min(1,(sec-.22)/.25))*3);
  const chestY=Math.min(42,sy);
  const pelvisY=Math.min(43,hy);
  const roll=Math.atan2(sx-hx,pelvisY-chestY);
  // The shirt is drawn about (sx, chestY). Rotate the two shoulder
  // sockets with that same pivot, including when the chest hits the mat.
  const shoulderDX=Math.round(5*Math.cos(roll));
  const shoulderDY=Math.round(5*Math.sin(roll));
  const cx=sx-shoulderDX,cy=chestY-shoulderDY;
  const farX=sx+shoulderDX,farY=chestY+shoulderDY;
  const settle=Math.min(1,Math.max(0,(sec-.30)/.26));
  const joint=(part,cx,cy,a,paint)=>turn('down-'+id+part,cx,cy,a,paint);
  // Long hair fans out onto the canvas as her torso descends.
  if(id){
    poly(ink,x-12,y-1,x+7,y+5,hx+6,hy-1,hx+5,51,x-9,51,x-16,Math.min(50,y+23));
    poly(p.n,x-11,y,x+6,y+5,hx+5,hy,hx+4,50,x-8,50,x-15,Math.min(49,y+23));
    line(x-10,y+1,x-13,Math.min(y+19,48),p.q,2);
    // Her tail folds behind the hair as the weight shifts back.
    if(sec<.25){
      const fold=Math.min(1,(sec-.10)/.15);
      const tx=hx-19+Math.round(fold*10),ty=hy-10+Math.round(fold*4);
      oval(tx,ty,6,8,ink);oval(tx,ty,5,7,p.h);oval(tx,ty-3,4,3,p.w);
      if(fold<.63)companion(tx-5,ty-14);
    }
  }
  function foot(px,py,side){
    const thighX=hx+(side?4:-4)*Math.cos(roll),thighY=pelvisY+(side?4:-4)*Math.sin(roll);
    const kx=Math.round((thighX+px)/2)+1,ky=Math.round(Math.min(thighY+3,py-6)-(side?2:0));
    for(let [w,c] of [[8,ink],[6,p.s],[4,p.t]]){
      segment(Math.round(thighX),Math.round(thighY),kx,ky,w,c);segment(kx,ky,px,py-4,w,c);
    }
    joint('shoe',px,Math.min(py-4,46-Math.round(settle*2)),-settle*(side?1.05:.38),()=>shoe(0,4,p));
  }
  if(id&&outer){
    if(sec<.30)joint('wrap',hx,Math.min(hy,39),roll*.45,()=>{g.translate(0,-36);wrap(0,0,0,p)});
    else {
      oval(hx-4,46,16,5,ink);oval(hx-4,46,15,4,p.h);
      line(hx-15,48,hx+6,48,p.W,2);
    }
  }
  foot(ax,ay,true);
  foot(bx,by,false);
  // The far elbow stays behind the torso, its glove folds over the ribs.
  const ex=Math.round((farX+fx)*.5),ey=Math.min(farY,fy)+1;
  for(const [w,c] of [[8,ink],[6,p.s],[4,p.t]]){
    segment(farX,farY,ex,ey,w,c);
    segment(ex,ey,fx,fy,w,c);
  }
  if(settle>.2){
    const cx=sx-6,cy=sy-2;
    segment(cx,cy,sx,cy,7,ink);
    segment(cx,cy,sx,cy,5,id?'#ffe0cb':p.t);
  }
  // One oriented sprite connects both joints all the way to the mat.
  const span=Math.max(8,Math.round(Math.hypot(sx-hx,chestY-pelvisY)));
  const seated=sec>=.235;
  joint((seated?'seated':'torso')+span,sx,chestY,roll,()=>drawTorso(id,0,0,0,span,seated));
  if(seated){
    // Bent upper leg in profile, with an open top edge at the waist.
    const shorts=id?p:{'#':ink,W:p.c,w:p.h,h:p.m,z:p.d,c:p.W};
    sprite(hx-6,pelvisY-4,[
      '.......#####...',
      '.....##WWwwc#..',
      '...WWWWWWWwc#..',
      '..wWWWWWWWWwc#.',
      '.hwWWWWWWWWwc#.',
      '.zhwWWWWWWwhc#.',
      '.#zhhwwwWhh##..',
      '..#zzhhhh##....',
      '...######......'],shorts);
  }
  if(id&&settle>.7)sprite(sx-4,sy-6,['.hc.','WchW','WhcW','WhcW','WchW','.ch.'],p);
  joint(sec<.22?'hit':'sleep',x,y,angle*Math.PI/180,()=>{
    g.translate(0,-12);head(id,.45,false,sec<.22?'crush':'out',false);
  });
  // Keep a visible sleeve bridging the far glove and the upper chest.
  segment(farX,farY,fx,fy,5,id?p.s:p.t);
  segment(farX,farY-1,fx,fy-1,3,id?p.t:p.f);
  glove(fx,fy,id,true);
  // A single unbroken silhouette connects the planted glove to the
  // shoulder. Avoid drawing a second round cuff over a bent elbow.
  const elbowX=Math.round((cx+gx)*.5)-Math.round((1-settle)*2);
  const elbowY=Math.min(48,Math.round((cy+gy)*.5)+1);
  for(const [w,c] of [[8,ink],[6,p.s],[4,p.t]]){
    segment(cx,cy,elbowX,elbowY,w,c);
    segment(elbowX,elbowY,gx,gy,w,c);
  }
  oval(cx,cy,4,4,ink);oval(cx,cy,3,3,p.t);
  line(cx-1,cy-2,elbowX,elbowY-2,id?p.h:p.f,2);
  if(id){
    sprite(cx-3,cy-4,['..whhw.','.wWwwh.','whhh...'],p);
    r(cx-2,cy,2,1,p.w);
  }
  glove(gx,gy,id);
}
