import * as T from 'three'
import { m,group,box,cyl,line,mesh,texture,plastic,label,batch,wire } from './geometry.js'
import {parts,holes,size,padList} from './board.js'
import routes from '../data/routes.json'

export function artwork(c,side){
 c.scale(10,10)
 if(side===1){c.translate(0,140);c.scale(1,-1)}
 c.fillStyle='#065345';c.fillRect(0,0,...size)
 c.lineJoin=c.lineCap='round'
 for(const t of routes.tracks){
  if(t.layer!==side)continue
  c.lineWidth=t.width;c.strokeStyle='#227966'
  c.beginPath();c.moveTo(...t.from);c.lineTo(...t.to);c.stroke()
 }
 if(!side){
  c.strokeStyle='#cedfd5';c.lineWidth=.14;c.textAlign='center';c.fillStyle='#eafcf4'
  for(const p of parts){
   c.strokeRect(p.x-p.w/2-.25,p.y-p.h/2-.25,p.w+.5,p.h+.5)
   c.font='bold 1.65px monospace'
   c.fillText(p.ref+' '+(p.type==='terminal'||p.type==='header'?p.value.toUpperCase():''),p.x,p.y-p.h/2-.95)
  }
  c.font='bold 5px monospace';c.fillText('DHS-C  /  R2',145,87)
  c.font='1.6px monospace';c.fillText('HYBRID SOLAR DISTILLER',145,91)
  c.fillText('HOMO RODANTES    •    CONTROL',145,95)
 }
 for(const {x,y,diameter=1} of [...padList,...routes.vias]){
  c.fillStyle='#e7c07b';c.beginPath();c.arc(x,y,diameter/2,0,2*Math.PI);c.fill()
  c.fillStyle='#15342f';c.beginPath();c.arc(x,y,diameter*.23,0,2*Math.PI);c.fill()
 }
}
export function board(parent){
 const g=group(parent,10,12,34)
 const substrate=new T.Shape()
 substrate.moveTo(-100,-70);substrate.lineTo(100,-70);substrate.lineTo(100,70);substrate.lineTo(-100,70);substrate.closePath()
 for(const [x,z] of holes){
  const h=new T.Path();h.absarc(x-100,70-z,1.7,0,Math.PI*2,true);substrate.holes.push(h)
  cyl(g,m.gold,x-100,-5,z-70,3,9,'y',6)
  cyl(g,m.steel,x-100,1,z-70,3,2)
  box(g,m.ink,x-100,2.04,z-70,3.5,.1,.7)
 }
 const pcb=new T.ExtrudeGeometry(substrate,{depth:1.6,bevelEnabled:false})
 mesh(g,pcb,m.pcb,0,0,0).rotation.x=Math.PI/2
 for(const side of [0,1]){
  const map=texture(2000,1400,c=>artwork(c,side))
  const face=mesh(g,new T.PlaneGeometry(...size),plastic(0xffffff,.45,.1,{map}),0,side?-1.61:.01,0)
  face.rotation.x=side?Math.PI/2:-Math.PI/2
 }
 for(const p of padList)cyl(g,m.steel,p.x-100,-1.88,p.y-70,.63,1.15,'y',8)
 for(const p of parts){
  const o=group(g,p.x-100,0,p.y-70),{w,h}=p
  switch(p.type){
   case 'relay':case 'transfer':
    box(o,m.black,0,1,0,w,2,h,.45)
    box(o,p.ref==='K1'?m.ink:m.cyan,0,10,0,w-.5,17,h-.45,1)
    label(o,p.ref+'  •  12V', '#f2faff',0,18.55,-2,w-4,3)
    label(o,p.value.toUpperCase(),'#f2faff',0,18.55,2,w-4,2.2)
    break
   case 'terminal':
    box(o,m.green,0,5,0,w,10,h,.6)
    for(const x of [-2.54,2.54]){
     box(o,m.black,x,4,-3.9,3.4,4,.4)
     cyl(o,m.ink,x,10,0,2,.3);cyl(o,m.steel,x,10.25,0,1.56,.4)
     box(o,m.ink,x,10.5,0,2.7,.13,.43).rotation.y=.54
    }
    break
   case 'header':
    box(o,m.white,0,2,0,w,4,h,.42)
    box(o,m.ink,0,4,0,w-1,.3,3)
    p.pads.forEach(([,x])=>box(o,m.gold,x,4.4,0,.65,5,.65))
    break
   case 'nano':
    box(o,m.blue,0,5,0,w,1.6,h,.68)
    for(const z of [-7.62,7.62])box(o,m.black,0,2,z,38,4,2.6)
    p.pads.forEach(([,x,z])=>cyl(o,m.gold,x,5.7,z,.6,1.6,'y',8))
    box(o,m.steel,-20,7.95,0,8,4.7,8,.55)
    box(o,m.black,-24.1,7.95,0,.2,3.3,6)
    box(o,m.black,-4,6.6,0,7.7,1.6,7.7,.4).rotation.y=Math.PI/4
    box(o,m.steel,7,6.5,1,4,1.8,3,.5)
    label(o,'NANO','#ffffff',14,5.88,-2,8,2.2)
    for(let i=0;i<5;i++)box(o,i===0?m.led:m.gold,-13,6.2,i*2-4,2.4,1,.97)
    break
   case 'charger':case 'buck':
    box(o,p.type==='charger'?m.pcb:m.cyan,0,4,0,w,1.6,h,.5)
    for(const [,x,z] of p.pads)cyl(o,m.gold,x,2.75,z,1.2,5.5)
    for(const s of [-1,1]){
     cyl(o,m.ink,15*s,11,-3*s,4,13)
     cyl(o,m.steel,15*s,17.6,-3*s,3.8,.3)
     box(o,m.ink,15*s,17.8,-3*s,5,.1,.3)
    }
    cyl(o,m.rubber,-4,8,0,7.3,7)
    for(let i=0;i<18;i++){
     const a=i*Math.PI/9
     box(o,m.copper,-4+Math.cos(a)*5.7,8.9,Math.sin(a)*5.7,4,7.7,1.08,.45).rotation.y=-a
    }
    cyl(o,m.ink,-4,12.4,0,3.3,1)
    box(o,m.steel,7,6,0,7,3,15)
    for(let i=0;i<5;i++)box(o,m.steel,4+i*1.5,10,0,.63,8,15)
    break
   case 'dip':case 'array':
    box(o,m.black,0,2.5,0,w,4,h-1,.6)
    p.pads.forEach(([,x,z])=>box(o,m.steel,x,1.25,z,.62,2.5,1.45))
    if(p.type==='dip')label(o,p.value,'#dbe4e9',0,4.55,0,18,2.5)
    break
   case 'cap':
    cyl(o,m.ink,0,6,0,3.1,12);cyl(o,m.steel,0,12,0,3,.4)
    break
   case 'fuse':
    box(o,m.ink,0,2,0,w,4,h,.42);cyl(o,m.white,0,6,0,2.5,15,'x')
    for(const s of [-1,1])cyl(o,m.steel,s*6,6,0,2.85,4,'x')
    break
   case 'led':cyl(o,m.led,0,3,0,1.7,6);break
   case 'switch':box(o,m.steel,0,2,0,6,4,6);cyl(o,m.red,0,5,0,1.8,3);break
   case 'ceramic':box(o,m.copper,0,2,0,3,4,1.8,.6);break
   default:
    cyl(o,p.type==='diode'?m.black:m.cyan,0,1.9,0,1.42,7,'x')
    cyl(o,m.steel,0,1.9,0,.4,10,'x')
    for(let i=0;i<(p.type==='diode'?1:4);i++)cyl(o,[m.white,m.red,m.ink,m.gold][i],2-i*1.3,1.9,0,1.46,.57,'x')
  }
 }
 batch(g)
 return g
}

export function supply(parent,pump){
 const g=group(parent)
 if(!pump)for(const x of [-22,133]){
  box(g,m.ink,x,49,-83,151,92,65,3)
  box(g,m.black,x,93,-83,151.4,5,65.4,1.5)
  box(g,m.rubber,x,96,-90,149,3,46,1)
  box(g,m.white,x,50,-50.3,105,44,.5,.22)
  label(g,'VRLA  |  12 V   7 Ah','#212a37',x,55,-49.9,92,10,true)
  label(g,'SEALED LEAD ACID  /  '+(x<0?'A':'B'),'#25334a',x,42,-49.9,89,6,true)
  for(const s of [-1,1]){
   const t=x+s*55
   box(g,s===1?m.red:m.rubber,t,96,-59,17,3,12,1)
   box(g,m.steel,t,99,-58,6,4,10,.6)
   wire(g,s===1?m.red:m.black,1.65,[[t,101,-58],[t,93,-45],[t,63,-43],[x,38,-43],[x<0?-42+s*2.54:-14+s*2.54,16,-32]])
  }
 }
 if(!pump){batch(g);return g}
 // Pump in its own cradle on the starboard side of the board.
 box(g,m.rubber,165,8,22,66,10,101,3)
 cyl(g,m.steel,165,36,30,23,67,'z')
 cyl(g,m.ink,165,36,-9,24,15,'z')
 cyl(g,m.black,165,36,77,27,31,'z',8)
 cyl(g,m.ink,165,36,94,22,6,'z')
 for(const x of [151,179]){
  cyl(g,m.white,x,36,105,5.7,18,'z')
  cyl(g,m.steel,x,36,110,6.4,4,'z')
 }
 for(const x of [149,181])for(const y of [20,52])cyl(g,m.steel,x,y,93,2,3,'z',6)
 for(const s of [-1,1])wire(g,s===1?m.red:m.black,1.4,[[165+s*6,35,-15],[151+s*4,29,-30],[80,20+s*3,-39],[27+s*2.54,16,-32]])
 batch(g)
 return g
}
