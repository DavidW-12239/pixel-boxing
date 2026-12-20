'use strict';
// The stage and the lettering use a shared 544 x 288 pixel grid.
const $ = id => document.getElementById(id);
const screenCanvas=$('fight'), ctx=screenCanvas.getContext('2d');
ctx.imageSmoothingEnabled=false;
let g=ctx;
const ink='#17122b', paper='#fff9e6';
function bitmap(w,h,paint){
  const b=document.createElement('canvas'), old=g;
  b.width=w;b.height=h;g=b.getContext('2d');g.imageSmoothingEnabled=false;
  paint();g=old;return b;
}
function r(x,y,w,h,c){
  g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));
}
function line(x,y,X,Y,c,s=1){
  const n=Math.ceil(Math.max(1,Math.abs(X-x),Math.abs(Y-y)));
  for(let i=0;i<=n;i++)r(x+(X-x)*i/n,y+(Y-y)*i/n,s,s,c);
}
function poly(c,...p){
  const ys=p.filter((_,i)=>i%2);
  const h=Math.max(...ys);
  for(let y=Math.min(...ys);y<h;y++){
    const hits=[];
    for(let i=0,j=p.length-2;i<p.length;j=i,i+=2){
      const a=p[i+1],b=p[j+1];
      if((a>y)!=(b>y))hits.push(Math.round(p[i]+(p[j]-p[i])*(y-a)/(b-a)));
    }
    hits.sort((a,b)=>a-b);
    for(let i=0;i<hits.length;i+=2)r(hits[i],y,hits[i+1]-hits[i],1,c);
  }
}
function oval(x,y,w,h,c){
  for(let i=-h;i<=h;i++){
    const a=Math.round(w*Math.sqrt(1-(i/(h+.25))**2));
    r(x-a,y+i,a*2+1,1,c);
  }
}
function ramp(y,h,colors,step=1){
  const grad=g.createLinearGradient(0,y,0,y+h);
  colors.forEach((c,i)=>grad.addColorStop(i/(colors.length-1),c));
  r(0,y,544,h,grad);
}
function randomSource(seed){return n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed/4294967296)*(n||1)}}
function sprite(x,y,pattern,pal){
  pattern.forEach((row,j)=>{for(let i=0;i<row.length;i++)if(pal[row[i]])r(x+i,y+j,1,1,pal[row[i]])});
}
// Five by seven arcade lettering. Each number encodes a single row.
const letters={
 A:[14,27,27,31,27,27,27],B:[30,27,27,30,27,27,30],C:[15,24,24,24,24,24,15],
 D:[30,27,27,27,27,27,30],E:[31,24,24,30,24,24,31],F:[31,24,24,30,24,24,24],
 G:[15,24,24,27,27,27,15],H:[27,27,27,31,27,27,27],I:[15,6,6,6,6,6,15],
 J:[7,3,3,3,3,27,14],K:[27,27,30,28,30,27,27],L:[24,24,24,24,24,24,31],
 M:[17,27,31,31,27,27,27],N:[27,27,31,31,31,27,27],O:[14,27,27,27,27,27,14],
 P:[30,27,27,30,24,24,24],Q:[14,27,27,27,27,30,15],R:[30,27,27,30,28,30,27],
 S:[15,24,24,14,3,3,30],T:[31,31,6,6,6,6,6],U:[27,27,27,27,27,27,14],
 V:[27,27,27,27,27,14,4],W:[27,27,27,31,31,31,10],X:[27,27,14,4,14,27,27],
 Y:[27,27,27,14,4,4,4],Z:[31,3,6,12,24,24,31],
 0:[14,27,27,27,27,27,14],1:[6,14,6,6,6,6,15],2:[30,3,3,14,24,24,31],
 3:[30,3,3,14,3,3,30],4:[27,27,27,31,3,3,3],5:[31,24,24,30,3,3,30],
 6:[14,24,24,30,27,27,14],7:[31,3,3,6,6,12,12],8:[14,27,27,14,27,27,14],
 9:[14,27,27,15,3,3,14],'!':[6,6,6,6,6,0,6],'.':[0,0,0,0,0,6,6],
 '-':[0,0,0,31,0,0,0],' ':[0,0,0,0,0,0,0]
};
function words(str,x,y,s,col=paper,border=1,align='center',italic=0,shade){
  const width=(str.length*6-1)*s;
  x=Math.round(x-(align==='center'?width/2:align==='right'?width:0));
  for(let pass=border?0:1;pass<=1;pass++){
    const b=pass?0:border;
    for(let i=0;i<str.length;i++)letters[str[i]].forEach((bits,row)=>{
      for(let j=0;j<5;j++)if(bits&(16>>j)){
        const left=x+(6*i+j)*s+Math.round((6-row)*italic);
        r(left-b,y+row*s-b,s+b*2,s+b*2+(pass?0:Math.ceil(s/2)),pass?(row>=4&&shade?shade:col):ink);
      }
    });
  }
}
function logo(){
  g=$('logo').getContext('2d');
  sprite(0,0,[
  '........#########','......##hhhhhhhhh##','.....#hwwwwwhhhhhhh#','....#hwwhhhrrrrrrrrh#',
  '...#hwphrrrrrrrrrrrr#','...#hwhrrrrrrrrrrrrrd#','...#hprrrrrrrrrrrrrrd#','...#hrrrrrrrrrrrrrrrd#',
  '...#rrrrrrrrrrrrrrrdd#','...#rrrrrrrrrrrdrrdd#','...#drrrrrrddrrddddd#','...#ddrrrdrrrddddd##',
  '..#rrddddrrrdddd##','.#hhrrrrdddddd##','#rhhrrrrrrdd##','#drrrhhrrrdd#','.#ddrrrrrdd#','..##dddrrdd#',
  '....##dddd#','......####'],{'#':'#0b0917',h:'#ff875b',w:'#fff9ce',p:'#ffd398',r:'#ff393c',d:'#b71839'});
  g.save();
  g.translate(27,0);g.transform(1,0,-.13,1,3,0);
  g.font='900 19px "Microsoft YaHei", "PingFang SC", sans-serif';
  g.lineWidth=2;g.strokeStyle=ink;g.strokeText('殴打犬绒',0,18);
  g.fillStyle='#fff9ef';g.fillText('殴打犬绒',0,18);
  g.restore();
  words('Mofu',108,4,2,'#ffeb69',1,'left',.5,'#ffb12c');
  g=ctx;
}


const skyline=bitmap(544,288,()=>{
  let rnd=randomSource(363),int=n=>Math.floor(rnd(n));
  ramp(0,151,['#544291','#a765b2','#e97ca0','#ff976c','#ffd987']);
  let glow=g.createRadialGradient(272,123,8,272,123,145);
  glow.addColorStop(0,'#ffed88f0');glow.addColorStop(.48,'#ffb4566a');glow.addColorStop(1,'#ff904000');
  r(0,0,544,151,glow);
  for(let i=0;i<55;i++){
    const x=int(544),y=36+int(98);
    r(x,y,4+int(29),1,y>97?'#ffe49b61':'#ffc4a344');
  }
  function cloud(x,y,w,h,c1,c2,c3){
    let lumps=[];
    for(let i=0;i<18;i++){
      let a=rnd(),size=(.15+rnd(.45)+.46*Math.sin(a*Math.PI))*h;
      lumps.push([Math.round(a*w),Math.round(size*(.9+rnd(.68))), Math.round(size)]);
    }
    for(let [off,c] of [[0,c1],[2,c2],[6,c3]]){
      if(off>h*.7)break;
      for(let [a,b,d] of lumps)if(d>off){
        const k=d-off;
        for(let j=0;j<k;j++){
          let u=Math.round((b-off)*Math.sqrt(1-(j/k)**2));
          r(x+a-u,y-j,2*u,1,c);
        }
      }
    }
    r(x-8,y+1,w+16,1,c2);r(x+int(10),y+3,w*.72,1,c2);
  }
  for(let [x,y,w,h] of [[-10,74,124,27],[112,68,88,9],[394,70,165,21],[316,84,74,6],[151,93,68,7],[20,99,105,15]])
    cloud(x,y,w,h,'#ffbf97','#f49798','#da79a2');
  for(let [x,y,w,h] of [[-8,123,204,16],[128,128,99,10],[351,111,161,17],[308,132,111,7],[208,119,24,4],[315,102,31,4]])
    cloud(x,y,w,h,'#ffe096','#ffc584','#ffac78');
  for(let y=-31;y<=31;y++){
    const b=Math.round(Math.sqrt(31.35**2-y*y));
    if([8,15,16,22,23,24,28,29].includes(y))continue;
    r(272-b,116+y,2*b+1,1,y<0?'#fffbd2':'#fff5ad');
  }
  // Distant hills, bay and reflections
  for(let i=0;i<2;i++)for(let x=0;x<544;x++){
    let h=Math.round((2+Math.sin(x*.05+i)+.5*Math.cos(x*.133)+.3*Math.sin(x*.33+i)+rnd(.3))*Math.abs(272-x)*.04);
    r(x,149-h+i*4,1,h+2,i?'#aa668c':'#ec8c85');
  }
  ramp(149,60,['#f6987b','#a36b9a','#574887','#343368']);
  for(let i=0;i<1400;i++){
    const x=int(544),y=int(58),sun=Math.abs(x-272)<rnd(35+y*.7);
    r(x,149+y,1+int(10),1,sun?(rnd()>.5?'#ffe48e':'#ffb477'):(rnd()>.5?'#ffb18c6b':'#673e8273'));
  }
  function city(depth){
    const palettes=[['#c27692','#ad688c','#e78b87','#ffcd86'],['#815587','#6f4d82','#c57184','#ffbc87'],['#453a72','#353467','#925287','#ffa07d']];
    let [wall,dark,side,lamp]=palettes[depth];
    for(let x=-5;x<544;){
      const dist=Math.abs(x-272),w=5+int(8+depth*9);
      if(dist<38+depth*47){x+=w;continue}
      const h=6+int((dist-17)*.17)+depth*8,base=151+depth*9;
      let y=base-h;
      const c=rnd()>.42?wall:dark;
      r(x,y,w,h,c);r(x+(x<272?w-3:0),y,3,h,side);
      if(rnd()<.7)r(x+2,y-3,w-5,4,c);
      if(rnd()<.35)r(x+3,y-int(13),1,13,c);
      r(x,y,w,1,side);
      const space=depth?4:3;
      for(let j=3;j<h-1;j+=space)for(let k=2;k<w-2;k+=space){
        if(rnd()<.58)r(x+k,y+j,depth?2:1,depth===2?2:1,rnd()>.6?lamp:side);
      }
      if(w>14 && rnd()<.5)r(x+4,y+1,2,h-1,side);
      x+=w+int(3);
    }
  }
  city(0);city(1);
  // Suspension bridge
  for(let x=310;x<541;x++){
    const d=(x-377+124)%124;
    let y=110+Math.round(Math.sin(d/124*Math.PI)**.73*35);
    r(x,y,1,2,'#834f77');
    if(x%6===0)r(x,y,1,153-y,'#a45c78');
  }
  r(311,151,233,4,'#764774');r(310,150,234,1,'#ffac70');
  for(let x of [377,501]){
    r(x-3,109,6,51,'#704575');r(x-3,109,1,51,'#ed9076');
    r(x-4,112,8,2,'#764675');r(x-4,119,8,2,'#764675');
    r(x-1,107,2,2,'#ffcf85');r(x-6,155,12,5,'#624375');
  }
  city(2);
  for(let i=0;i<85;i++){
    let x=int(544),y=169+int(18);
    if(Math.abs(x-272)>94){
      r(x,y,10+int(18),208-y,'#302957');r(x,y,12,1,'#644475');
      for(let j=0;j<6;j++)r(x+int(13),y+2+int(20),2,2,rnd()>.5?'#be6c79':'#695081');
    }
  }

  function palm(x,y,dir,size,c,light){
    g.save();g.translate(x,y);g.scale(dir,1);
    let height=208-y;
    for(let i=0;i<height;i++){
      const a=-.48*i+.0019*i*i;
      r(a-3-i*.025,i,6+i*.054,1,c);
      r(a+2+i*.025,i,i%6>1?1:2,1,light);
    }
    for(const [dx,dy,arc] of [[-53,29,20],[-69,-8,16],[-34,-28,10],[13,-32,8],[51,-9,17],[72,20,19],[39,46,16],[-14,53,11]]){
      const X=dx*size,Y=dy*size,sg=Math.sign(X);
      for(let i=0;i<58;i++){
        const t=i/57,u=t*X,v=Y*t-Math.sin(t*Math.PI)*arc*size;
        const len=(1+Math.sin(t*Math.PI)**.72*(9+rnd(9)))*size;
        if(i%5!==2)line(u,v,u+len*sg*(.34+rnd(.53)),v+len,c,1+int(2));
        if(i<53)line(u,v,u+sg*len*.6,v+len*.4,c,2);
        r(u,v-1,2,2,light);r(u,v,3,2,c);
      }
    }
    g.restore();
  }
  palm(108,133,-1,.54,'#41305e','#7a4070');palm(450,139,1,.52,'#403060','#7a4270');
  palm(39,76,1,1.07,'#241f48','#492951');palm(508,83,-1,1.14,'#231e45','#522855');
  for(let i=0;i<120;i++){
    let x=rnd()<.5?int(84):544-int(84);
    line(x,207,x-20+int(40),160+int(40),'#211e43',3);
  }
});

const ring=bitmap(544,288,()=>{
  let rnd=randomSource(2713);
  // Canvas and painted markings
  r(0,206,544,82,'#222147');
  ramp(208,72,['#464579','#676099','#59558f','#4c4b83','#393967']);
  for(let y=208;y<280;y++){
    let w=10+(y-208)*2.8;
    r(272-w,y,w*2,1,'#ffb58a0f');
  }
  for(let k=-4;k<=4;k++){
    let x=272+80*k;
    line(x,208,x+24*k,282,'#302c5a75');line(x+1,208,x+24*k+1,282,'#b29fca60');
  }
  for(let y of [218,248,275]){
    r(0,y,544,1,'#302c5a6b');r(0,y+1,544,1,'#cdadcc3a');
  }
  for(let i=0;i<1550;i++)r(rnd(544),208+rnd(72),1+rnd(4),1,rnd()>.45?'#d4acc214':'#2826541e');
  for(let side of [1,-1]){
    g.save();g.translate(side===1?0:544,0);g.scale(side,1);
    poly('#191c4266',0,209,58,209,100,280,0,280);
    poly('#c8b4cd',0,261,60,213,272,213,272,214,64,214,0,268);
    poly('#c8b4cd',0,272,272,272,272,274,0,274);
    g.restore();
  }
  g.save();g.translate(272,236);
  const dye='#ccb6cf59';
  for(let i=-19;i<=19;i++){
    const a=Math.round(61*Math.sqrt(1-(i/19.1)**2)),b=Math.round(54*Math.sqrt(Math.max(0,1-(i/16.7)**2)));
    r(-a,i,a-b,1,dye);r(b,i,a-b,1,dye);
  }
  poly(dye,0,-13,10,-5,42,-5,17,1,27,10,0,5,-27,10,-17,1,-42,-5,-10,-5);
  for(let i=0;i<3;i++){
    r(65,3*i-5,44-11*i,2,dye);r(-109+11*i,3*i-5,44-11*i,2,dye);
  }
  g.restore();
  r(0,279,544,9,'#171735');r(0,279,544,2,'#8881ac');r(0,282,544,2,'#3b3a69');
  r(0,285,544,1,'#282852');
  // Ring ropes with bindings and turnbuckles
  const ropes=[['#711c41','#ec3849','#ff9470'],['#595381','#dad2de','#fffbe9'],['#272c67','#376be0','#79c4ff']];
  ropes.forEach(([lo,mid,hi],i)=>{
    const y=152+21*i;
    for(let x=0;x<544;x++){
      let dy=Math.round(Math.sin(x/544*Math.PI)*4);
      r(x,y+dy-1,1,8,'#231934');r(x,y+dy,1,6,lo);
      r(x,y+dy,1,4,mid);r(x,y+dy+1,1,1,hi);
    }
    for(let x of [93,451]){
      r(x-3,y+1,6,8,'#252043');r(x-2,y+2,4,6,'#696384');r(x-1,y+2,2,4,'#f2dacc');
      if(i<2){r(x-2,y+9,4,13,'#372a4e');r(x-1,y+9,1,13,'#aa94a7')}
    }
  });
  for(let side of [1,-1]){
    g.save();g.translate(side===1?0:544,0);g.scale(side,1);
    const [lo,mid,hi]=ropes[side===1?0:2];
    r(20,128,18,85,ink);r(22,130,14,81,'#454365');r(25,130,3,81,'#887386');r(23,130,11,2,'#f9c68b');
    for(let i=0;i<3;i++){
      const y=153+21*i;
      poly(ink,0,y+4,24,y-3,24,y+5,0,y+14);
      poly(ropes[i][1],0,y+6,24,y-2,24,y+3,0,y+12);
      line(0,y+6,20,y,ropes[i][2],2);
      r(35,y-3,21,10,ink);r(40,y-2,14,3,'#4e455f');
    }
    poly(ink,22,142,26,138,44,138,49,143,49,201,45,206,25,206,22,202);
    r(24,143,23,58,lo);r(26,140,18,64,lo);r(30,141,15,60,mid);
    r(29,141,14,2,hi);r(43,144,2,53,hi);
    r(26,144,2,53,mid);
    for(let y of [160,168,176])poly('#fff2d9',33,y,38,y-3,43,y,43,y+4,38,y+1,33,y+4);
    g.restore();
  }
});
function drawWorld(t){
  g.drawImage(skyline,0,0);
  for(let i=0;i<5;i++){
    let x=[200,215,224,322,335][i]+Math.round(7*Math.sin(t*.26+i*.45)),y=[82,77,86,68,74][i]+Math.round(2*Math.sin(t*.8+i));
    const a=Math.round(Math.cos(t*3+i)*1.3);
    line(x-4,y-1-a,x,y+1,'#6d405e');line(x,y+1,x+3,y-a,'#6d405e');r(x-1,y+1,2,2,'#6d405e');
  }
  for(let i=0;i<32;i++){
    let a=t*2+i*13.2;if(Math.sin(a)>.58)r(221+(i*83)%97,150+(i*13)%42,Math.sin(a)*5,1,'#fff5bb');
  }
  g.drawImage(ring,0,0);
}
