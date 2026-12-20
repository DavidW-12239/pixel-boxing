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
 '#':'#171329',k:'#412338',n:'#774451',p:'#a87578',q:'#d7a49b',e:'#ffd7c0',
 d:'#7c2144',m:'#c6356b',c:'#ff6590',h:'#ffacc2',w:'#ffe6e4',W:'#fffdf6',
 s:'#c96983',t:'#ffadbe',f:'#ffdbdd',l:'#fff8fb',z:'#c29ab4',u:'#a55968',
 b:'#4b83dc',B:'#7ee3ff',a:'#dc852e',A:'#ffe577'
};
function mofuHead(blink,hurt,attack,t){
  // Same grid, outline and facial proportions as Kai. The sprite faces right before mirroring.
  sprite(-13,-1,[
    '.........###.###..........',
    '......###WhW#WhW###.......',
    '.....#WhWWWWWWWWWhW#......',
    '....#WWWWzpppppzWWWW#.....',
    '...##WzpqeeeeeeeqpzW##....',
    '..#e#pqeeqqqqqqqeeqp#p#...',
    '.#qqqppqqqqqqqqqqqqpqqp#..',
    '.#qpqpnpqeeqqqqeeqpqpqpn#.',
    '.#pppnkqqqqeeeeqqqqpnqpn#.',
    '..#pnnpqqpqqqqqqpqqpnpp#..',
    '..#nnpqqpqpqqqqqpqqpnnp#..',
    '...#ppqqpqpqqpqqpnqppn#...',
    '...#ppqqpqpqqpqqnnqppn#...',
    '...#ppqqppqqpnqpnknqpn#...',
    '...#npqqppppnnppkfkppk#...',
    '...#npqqpnnkffknkffnk#....',
    '...#npqqnkfffffffwwww#....',
    '...#npqqnkwwwwwwwwwww#....',
    '..#pnpqqnkwwwwwwwwwww#....',
    '..#pppqpnnwwwwwwwwwww#....',
    '..#pnqpnnkchwwwwwwwhc#....',
    '..#nnqppnnkwwwwwwwww#.....',
    '..#npnqpnnnkfwwwwww#......',
    '...#nnnppnnnkfffff#.......',
    '....###nnnn#######........',
    '.......####...............'],mofu);
  const flop=Math.round(Math.sin(t*6)*.65);
  sprite(-15,3+flop,[
    '...######.','..#qeeeeq#','.#eqqqqqp#','#qqqqqqpn#','#qqqqppn#.','#pqpppn#..','.#pppn#...','..#pn#....','...##.....'],mofu);
  sprite(-10,5+flop,['WW.WW','hWWhh','.m.m.'],mofu);
  sprite(-9,10,['W.W','WWW','.h.'],mofu);
  sprite(0,9,['W...W','WWWWW','z...z'],mofu);
  if(hurt||blink){
    for(let x of [-3,5]){
      line(x,16,x+2,17,ink);line(x+2,17,x,18,ink);
    }
  }else{
    sprite(-4,14,['#####','.Wb#B','.Wb#B','..BBk'],mofu);
    sprite(4,14,['.###','.Wa#','.Wa#','.AAk'],mofu);
  }
  if(hurt||attack)sprite(1,19,['###','#c#'],mofu);
  else sprite(0,19,['.k.k.','..k..'],mofu);
}
function mofuBack(t,bob,lean){
  g.save();g.translate(Math.round(lean*.66),bob);
  // Hair behind the shoulders
  poly(ink,-12,10,10,12,9,32,12,41,7,39,6,42,-12,42,-16,39,-19,42,-18,33);
  poly(mofu.n,-11,12,9,13,8,32,10,39,6,37,5,41,-12,41,-16,37,-18,40,-17,32);
  const swing=Math.round(Math.sin(t*5)*1.5);
  poly(mofu.p,-11,14,-7,19,-10+swing,36,-12+swing,40,-13,32,-16+swing,38);
  line(-11,17,-15+swing,35,mofu.q,2);
  const y=Math.round(1.55*Math.sin(t*5));
  g.translate(Math.round(Math.sin(t*5+.8)*1.5),2);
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
  sprite(-26,12+y,[
    '...#######..',
    '..#WWWWkkk#.',
    '.#kWWWWkkk#.',
    '.#kWkWkWkk#.',
    '..#WWhWW##..',
    '...#cWhc#...',
    '..#W####W#..'],mofu);
  sprite(-29,5+y,['.....#####..','..###hhWW#..','.#hWW#..W#..','#hW...hWh#..','#W.hWWh##...','.Whh###.....'],mofu);
  g.restore();
}
const dress=[
    '.....#############.....',
    '....#chWWWWWhWWhhc#....',
    '....#hWWWWWWWWWWWc#....',
    '...#chWWhWWWWWWWhhc#...',
    '...#hhWWhWWWWWWWWhc#...',
    '..#chWWWhWWWWWWWWhhc#..',
    '.#chhWWhWWWWWWWWWWhcc#.',
    '.#hhWWWhWWWWWWWWWWhhh#.',
    '#cWWWWWhhWWWWhWWWWWWWh#',
    '#hzhWWzWWWhWWWhWWhWWzh#',
    '.#cczzWWWhhWWWhhWWzzc#.',
    '..##mmcczzhhhhhzzcc##..',
    '....####ccccccc####....',
    '........#######........'];
const topMofu=[
    '.....############...',
    '...##WhhWWWWWWWh##..',
    '..#WWWhccchhhcccWW#.',
    '.#WWzhWWWWcccWWWhhW#',
    '.#whhcWWWhWmWhWWWch#',
    '.#hcccWWWchhhcWWWhc#',
    '..#ccchWWWcccWWWhc#.',
    '...#chhWWWWWWWWWh#..',
    '...#zhhWWWWWWWWWh#..',
    '...#chhWWWWWWWWWh#..',
    '...#chhWWWWWWWWWh#..',
    '...#zhhWWWWWWWWWh#..',
    '...#mccchhhhhhhcc#..',
    '....#############...'];
function head(id,t,blink,hurt,attack){
  if(id)return mofuHead(blink,hurt,attack,t);
  const pal=kits[id];
  if(!id){
    const sw=Math.round(Math.sin(t*6)*1.5);
    poly(ink,-8,9,-16,11,-23,8+sw,-20,12+sw,-23,14+sw,-16,15,-8,13);
    poly(pal.c,-10,10,-16,12,-21,10+sw,-19,12+sw,-21,13+sw,-16,14,-10,12);
    poly(ink,-9,11,-14,14,-17,18-sw,-21,21-sw,-15,21-sw,-10,16,-8,15);
    poly(pal.m,-10,13,-14,15,-17,19-sw,-19,20-sw,-15,20-sw,-11,16);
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
  if(hurt||blink){
    r(-3,15,7,4,pal.f);r(6,15,3,4,pal.f);
    line(-2,16,2,17,ink);r(-2,18,4,1,ink);line(6,17,8,16,ink);
  }else{
    r(1,16,2,3,ink);r(7,16,1,3,ink);
    r(-3,14,2,1,ink);r(-1,15,3,1,ink);r(2,16,2,1,ink);
    r(8,14,1,2,ink);r(7,15,2,1,ink);
  }
  r(2,20,4,1,ink);
  if(hurt||attack){r(2,20,5,2,ink);r(3,20,3,1,paper)}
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
function leg(x,y,far,p){
  let knee=far?x-1:x+2;
  segment(far?5:-5,39,knee,y-7,7,ink);
  segment(far?5:-5,39,knee,y-7,5,p.s);
  segment(far?6:-4,39,knee+1,y-7,3,far?p.t:p.f);
  sprite(x-5,y-8,p===mofu?[
    '..#######.....',
    '.#hWWWWW#.....',
    '.#zccWcc#.....',
    '.#hWhchWh#....',
    '.#zwhhhWWh#...',
    '.#hWWWWWWW##..',
    '#hWWWhhcchhW#.',
    '#zwwhccWWWWhh#',
    '#mcchhhhhhhhc#',
    '.############.']:[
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
function arm(x,y,X,Y,endX,endY,p,far){
  for(let [w,c] of [[8,ink],[6,p.s],[4,far?p.t:p.f]]){
    segment(x,y,X,Y,w,c);segment(X,Y,endX,endY,w,c);
  }
  r(x-2,y-2,3,2,p.l);
  let wx=Math.round(endX*.68+X*.32),wy=Math.round(endY*.68+Y*.32);
  segment(wx,wy,endX,endY,9,ink);segment(wx,wy,endX,endY,7,p.d);
  segment(wx,wy,endX,endY,5,p.W);
}
function fighter(f,t){
  const id=f.id,p=id?mofu:kits[0],dir=id?-1:1;
  const step=Math.sin(f.walk), walking=Math.abs(f.v)>12;
  const bob=Math.round(Math.sin(t*6+id*2)*.95);
  const act=f.move, hit=f.stun>0, guard=f.block, dodge=f.slip>0;
  const down=f.fall>0, tilt=down?Math.min(1,f.fall/.48):0;
  const punch=act?Math.min(1,act.elapsed/act.wind):0;
  let extend=act?Math.max(0,Math.min(1,(act.elapsed-act.wind+.089)/.089,1-(act.elapsed-act.wind-.065)/act.back)):0;
  const power=act?.heavy, prep=power?Math.sin(Math.PI*punch):0;
  let lean=Math.round(extend*(power?7:4)-prep*3+(hit?-4:0)-(dodge?6:0));
  let bend=Math.round(guard?2:dodge?7:hit?1:prep*3);
  const shift=(walking?Math.round(Math.abs(step)*1.8):bob)+bend;
  g.save();g.translate(Math.round(f.x),236);g.scale(2*dir,2);g.translate(0,-52);
  if(down){
    g.translate(0,52);g.rotate(-Math.PI*.5*tilt);g.translate(0,-52+16*tilt);
  }
  if(id)mofuBack(t,shift,lean);
  let stride=walking?Math.round(step*4):0;
  leg(8+stride,50-(walking&&step>0?1:0),true,p);
  leg(-10-stride,50-(walking&&step<0?1:0),false,p);
  const body=Math.round(lean*.6);
  if(id)sprite(body-11,30+Math.round(shift*.48),dress,p);
  else sprite(body-10,32+Math.round(shift*.38),[
    '...##############...',
    '..#zzWWWWWWWWWWW#...',
    '..#zzWWW####WWWz#...',
    '..#mmmm#hawh#ccc#...',
    '.#dmchcc####ccccm#..',
    '.#dmWhcccccmmcccm#..',
    '.#dmWhcccmmdmcccm#..',
    '#ddmWhccmddmdmcccm#.',
    '#dmcccmmd##ddmcccm#.',
    '#zWWWWWW#..#zWWWWW#.',
    '.#######....######..'],p);
  g.translate(0,shift);
  const farX=Math.round((guard?11:15)+lean+(!power?extend*(16-(act?.shorten||0)):0));
  const farY=Math.round((guard?16:22)+(!power?-extend*5:0)-bob*.6);
  const nearX=Math.round((guard?0:id?-5:-4)+lean+(power?extend*((id?31:30)-(act?.shorten||0)):0)-prep*6);
  const nearY=Math.round((guard?17:id?26:25)-(power?extend*9:0)+prep*3+bob*.65);
  arm(lean+5,25,Math.round((lean+farX)*.5)+1,Math.round(30-extend*(!power?10:0)),farX,farY,p,true);
  sprite(body-10,20,id?topMofu:[
    '.......########.....',
    '.....##uusstttt#....',
    '...##sttussuussf##..',
    '..#stffttttffffflf#.',
    '.#stlflfftffflffff#.',
    '.#stffffstffffffff#.',
    '.#ustffssttttfttt#..',
    '..#usssuutsssssss#..',
    '...#ussttttsttftt#..',
    '...#uustfffttfft#...',
    '...#uusttttstttt#...',
    '...#uustfffttffts#..',
    '...#uuussttsstts#...',
    '....############....'],p);
  g.save();g.translate(lean+(hit?-2:0),hit?-2:0);
  head(id,t,(t+id)%4.7<.095,hit||down,extend>.65);
  g.restore();
  glove(farX,farY,id,true);
  arm(lean-7,26,Math.round(lean-7+extend*(power?19:0)),Math.round((guard?26:31)-extend*(power?10:0)),nearX,nearY,p,false);
  if(id&&!guard&&extend<.3){
    sprite(body,25,['cWW..WWc','chWccWhc','.mmccmm.','..c..c..'],p);
    sprite(body-1,32,['mch...hcm','chhhchhhc','mccmmmccm','..m...m..'],p);
  }
  glove(nearX,nearY,id);
  g.restore();
}






