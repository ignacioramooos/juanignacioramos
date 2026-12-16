import * as T from 'three'
import {m,v,group,box,cyl,line,mesh,texture,plastic,batch,cad,wire,ring} from './geometry.js'
import {board,supply} from './electronics.js'

const CX=-159, lidY=179
function bead(g,a,b,r=2){
 const p=v(...a),q=v(...b)
 let seed=40
 const rand=()=>((seed=seed*16807%2147483647)/2147483647-.5)
 wire(g,m.seal,r,Array.from({length:16},(_,i)=>p.clone().lerp(q,i/15).add(v(rand(),rand(),rand()).multiplyScalar(r)).toArray()))
}
function plate(g,mat,w,d,y,t,r,cutouts=[]){
 const p=new T.Shape()
 const a=w/2-r,b=d/2-r
 for(const [i,j,k] of [[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])p.absarc(i*a,j*b,r,k*Math.PI/2,(k+1)*Math.PI/2,false)
 p.closePath()
 for(const [x,z,u,h] of cutouts){
  const path=new T.Path()
  if(!h)path.absarc(x,-z,u,0,Math.PI*2,true)
  else{
   path.moveTo(x-u/2,-z-h/2);path.lineTo(x-u/2,-z+h/2);path.lineTo(x+u/2,-z+h/2);path.lineTo(x+u/2,-z-h/2);path.closePath()
  }
  p.holes.push(path)
 }
 const o=mesh(g,new T.ExtrudeGeometry(p,{depth:t,bevelEnabled:false,curveSegments:8}),mat,0,y,0)
 o.rotation.x=-Math.PI/2
 return o
}
function housing(g){
 plate(g,m.lip,433,241,0,3,13)
 const contour=[]
 for(let j=0;j<=1;j++){
  for(const [i,k,n] of [[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]]){
   for(let l=0;l<=9;l++){
    const a=(n+l/9)*Math.PI/2
    contour.push(i*(203.5+9.75*j)+13*Math.cos(a),2+j*166,k*(107.5+9.5*j)+13*Math.sin(a))
   }
  }
 }
 const shell=new T.BufferGeometry(),idx=[]
 for(let i=0;i<40;i++){const j=(i+1)%40;idx.push(i,i+40,j,j,i+40,j+40)}
 shell.setAttribute('position',new T.Float32BufferAttribute(contour,3));shell.setIndex(idx);shell.computeVertexNormals()
 mesh(g,shell,m.glass)
 for(const [y,w,d,r] of [[4,431,239,2.5],[151,451,259,1.7],[163,454,262,2.2],[168,463,271,3]]){
  ring(g,m.lip,0,y,0,w,d,14,r)
 }
 for(const s of [-1,1]){
  box(g,m.glass,0,158,s*130,426,14,2.6)
  box(g,m.lip,s*226,158,0,3,15,235)
  for(const x of [-200,200])box(g,m.lip,x,2,s*104,23,4,13,2)
 }
 // Field terminal strip, screw heads, wire collars and moulded side ribs
 for(let k=0;k<8;k++){
  const y=29+9.5*k,z=121+y*.056
  box(g,m.white,-79,y,z+5,18,9,10,1.6)
  for(const x of [-83.8,-74.2]){
   cyl(g,m.steel,x,y,z+10.2,2.65,2,'z')
   box(g,m.black,x,y,z+11.28,3.3,.62,.2).rotation.z=k*.45
  }
  cyl(g,k%2?m.blue:m.ink,-68,y,z+4,1.9,7,'x')
 }
 for(const x of [-24,129]){
  line(g,m.lip,1.25,[x,9,121],[x,107,127])
  line(g,m.lip,1.25,[x+6,9,121],[x+6,107,127])
 }
 for(let i=0;i<2;i++){
  const y=34+i*80
  box(g,m.black,-229,y,0,20,16,35,3)
  cyl(g,m.steel,-222,y,0,11,7,'x',6)
 }
 wire(g,m.black,1.8,[[-240,114,0],[-256,105,0],[-260,53,10],[-250,35,11],[-238,34,11]])
 wire(g,m.black,1.75,[[-238,34,0],[-255,29,33],[-228,21,119],[-167,22,134],[-89,40,129]])
 // Proposed drain through the low prechamber wall
 cyl(g,m.gold,-223,19,-81,8,19,'x',6)
 cyl(g,m.ink,-235,19,-81,7,12,'x')
 box(g,m.blue,-236,27,-81,6,4,26,1)
 batch(g)
}
function deck(g){
 plate(g,m.glass,472,280,170,4,16,[[CX,0,98,98],[CX,106,4],[-190,106,5],[-158,-107,5]])
 ring(g,m.lip,0,171,0,469,277,16,4.8)
 ring(g,m.lip,0,174,0,444,252,13,2.4)
 ring(g,m.glass,0,174,0,425,234,14,1.85)
 for(const z of [-138,138])box(g,m.lip,0,168,z,440,10,3,1)
 for(const x of [-234,234])box(g,m.lip,x,168,0,3,10,250,1)
 for(const s of [-1,1]){
  bead(g,[CX+s*50,175,-50],[CX+s*50,175,50],4)
  bead(g,[CX-50,175,s*50],[CX+50,175,s*50],4)
 }
 for(const [x,z] of [[CX,106],[-190,106],[-158,-107]]){
  cyl(g,m.white,x,176,z,7,5,'y',6)
  cyl(g,m.steel,x,172,z,4.3,14)
 }
 cyl(g,m.white,-190,149,106,3,41)
 cyl(g,m.white,-190,143,106,11,15)
 cyl(g,m.black,-190,134,106,5,3)
 batch(g)
}
function basin(g){
 box(g,m.ink,55,109,0,318,3,246,1.45)
 box(g,m.foam,55,105.5,0,315,4,241,1.9)
 for(const s of [-1,1]){
  bead(g,[-102,111,s*122],[212,111,s*122])
  bead(g,[55+s*158,111,-121],[55+s*158,111,121])
 }
 const normal=texture(512,512,(c,w,h)=>{
  const data=c.createImageData(w,h)
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
   const k=(i+j*w)*4
   data.data[k]=128+10*Math.sin(i*.2+j*.12)+5*Math.cos(j*.5)
   data.data[k+1]=128+9*Math.sin(j*.45+i*.04)+7*Math.cos(i*.17-j*.13)
   data.data[k+2]=255;data.data[k+3]=255
  }
  c.putImageData(data,0,0)
 })
 normal.colorSpace=T.NoColorSpace
 const surface=plastic(0x183947,.21,.26)
 surface.normalMap=normal;surface.normalScale.set(.41,.41);surface.envMapIntensity=1.1
 mesh(g,new T.PlaneGeometry(310,239),surface,55,132.2,0).rotation.x=-Math.PI/2
 box(g,m.water,55,121,0,310,21,239,.7)
 batch(g)
}
function chambers(g){
 // Leave a shared throat above the solar deck, closed toward the product tank.
 box(g,m.ink,-105,56,0,3,106,239)
 for(const s of [-1,1]){
  box(g,m.ink,-105,139,s*82,3,61,74)
  box(g,m.ink,CX,85,s*46,106,164,3)
  bead(g,[-212,5,s*46],[-212,165,s*46])
  bead(g,[-105,5,s*46],[-105,165,s*46])
  bead(g,[-212,166,s*46],[-105,166,s*46],1.6)
  bead(g,[-105,5,s*119],[-105,162,s*119],2.4)
 }
 for(const s of [-1,1])box(g,m.lip,CX+s*48,81,83,2,155,67)
 for(const z of [51,115])box(g,m.glass,CX,81,z,96,155,2)
 box(g,m.lip,CX,5,83,97,3,67)
 box(g,m.water,CX,19,83,94,24,61,1)
 box(g,m.water,CX,65,-82,98,122,65,1)
 box(g,m.water,CX,68,0,98,128,86,1)
 for(const y of [34,114]){
  for(const s of [-1,1])line(g,m.steel,3.5,[-221,y,11*s],[-146,y,11*s])
  wire(g,m.steel,3.5,[[-147,y,-11],[-137,y,-8],[-134,y,0],[-137,y,8],[-147,y,11]])
 }
 for(const x of [-178,-155]){
  cyl(g,m.copper,x,132,-77,1.7,55)
  box(g,m.white,x,155,-77,7,9,8,1)
 }
 cyl(g,m.white,-130,137,-46,8,8,'z')
 cyl(g,m.ink,-130,137,-41.8,6,.5,'z')
 cyl(g,m.steel,-211,144,-83,5.5,23,'x')
 cyl(g,m.steel,-175,101,39,3,53)
 box(g,m.white,-175,131,39,8,7,8)
 batch(g)
}

function liner(g){
 // Inner sloped plates, one trapezoid per face.
 for(let i=0;i<4;i++){
  const o=group(g)
  o.rotation.y=i*Math.PI/2
  const panel=new T.BufferGeometry()
  panel.setAttribute('position',new T.Float32BufferAttribute([-78,12,79,78,12,79,9,107,10,-9,107,10],3))
  panel.setIndex([0,1,2,0,2,3]);panel.computeVertexNormals()
  mesh(o,panel,m.foil)
  for(let j=-8;j<=8;j++)line(o,m.steel,.23,[j*9,13,78],[j*1.1,106,10])
  bead(o,[76,13,76],[9,106,9],1.28)
 }
 batch(g)
}

function tec(g){
 box(g,m.foil,0,0,-2.45,38,38,5,.5)
 box(g,m.white,0,0,2,40,40,4,.5)
 box(g,m.copper,0,0,9,39,42,10,1.4)
 for(const s of [-1,1]){
  box(g,m.black,17*s,0,11,5.2,47,9,2)
  for(const t of [-1,1])cyl(g,m.steel,17*s,19*t,16,1.8,2,'z',6)
  cyl(g,m.gold,s*22,0,9,5.8,9,'x',6)
  cyl(g,m.ink,s*30,0,9,7,13,'x')
  cyl(g,m.blue,s*37,0,9,6.5,3,'x')
 }
 for(let i=-4;i<=4;i++)box(g,m.copper,i*2.7,0,14.25,1.4,38,1,.3)
 batch(g)
}
function junction(g,s){
 // Push-fit tee with one vertical and two lateral legs.
 const x=s*102
 for(const a of [-1,1]){
  cyl(g,m.ink,x,51,a*10,8,23,'z')
  cyl(g,m.rubber,x,51,a*17,9.5,9,'z')
  cyl(g,m.blue,x,51,a*22,7.4,3,'z')
  cyl(g,m.steel,x,51,a*20,9.7,1.4,'z')
 }
 cyl(g,m.black,x,42,0,8,19)
 cyl(g,m.blue,x,32,0,7,4)
 cyl(g,m.steel,x,35,0,8.4,2)
}
function beacon(g){
 box(g,m.black,0,113,0,25,5,25,2)
 cyl(g,m.white,0,120,0,11,10)
 cyl(g,m.glass,0,134,0,10.2,21)
 cyl(g,m.led,0,132,0,6,13)
 cyl(g,m.lip,0,144,0,10,2)
 for(let i=0;i<10;i++){
  const a=i*Math.PI/5
  cyl(g,m.lip,9*Math.cos(a),134,9*Math.sin(a),.65,19)
 }
 box(g,m.blue,51,59,0,2.6,20,13,1).rotation.z=.63
 cyl(g,m.gold,54,58,0,5,3,'x')
 wire(g,m.black,.84,[[8,118,5],[23,98,12],[50,62,29],[85,14,68],[88,2,81]])
 wire(g,m.red,.8,[[9,118,4],[24,98,11],[52,62,28],[86,14,67],[90,1,80]])
 batch(g)
}
function strip(g){
 for(const z of [1,-1])for(let i=0;i<2;i++){
  const c=i===0?m.red:m.black
  wire(g,c,1.12,[[14+i*3,38,z*72],[22+i*4,21,z*85],[35+i*4,12-i*3,z*88],[72,11-i*3,z*87],[87,9-i*3,z*81],[91,7-i*3,z*68],[92,5-i*3,z*54]])
 }
 wire(g,m.red,1.2,[[-14,32,78],[-29,14,87],[-78,11,88],[-87,11,77],[-88,10,0],[-87,11,-77],[-76,10,-87],[-28,13,-87],[-14,32,-78]])
 for(const p of [[-48,11,88],[38,10,88],[72,10,87],[-88,11,45],[-88,11,-56],[71,9,-87]]){
  box(g,m.lip,...p,7,9,7,2.5)
 }
 batch(g)
}
export async function machine(root){
 const [baseMesh,capMesh]=await Promise.all([cad('base'),cad('cap')])
 const components={},motion=[],harness=group(root)
 function part(id,at,delta,build){
  const g=group(root,...at)
  g.userData.id=id;(components[id]??=[]).push(g)
  motion.push([g,v(...at),v(...delta)])
  if(build)build(g)
  return g
 }
 part('body',[0,0,0],[0,0,0],housing)
 part('body',[0,0,0],[0,168,0],deck)
 part('basin',[0,0,0],[0,99,0],basin)
 part('chambers',[0,0,0],[-75,45,0],chambers)
 part('power',[0,0,0],[0,0,-108],p=>supply(p,false))
 const pump=part('power',[0,0,0],[0,0,-108],p=>supply(p,true))
 pump.userData.pump=true
 part('board',[0,0,0],[0,0,193],board)
 const base=part('condenser',[CX,lidY,0],[0,244,0])
 mesh(base,baseMesh,m.pla).rotation.y=Math.PI
 const capY=lidY+99
 const cap=part('condenser',[CX,capY,0],[0,381,0])
 mesh(cap,capMesh,m.pla)
 part('condenser',[CX,capY,0],[0,381,0],beacon)
 part('condenser',[CX,capY,0],[0,317,0],liner)
 part('condenser',[CX,capY,0],[0,381,0],strip)
 for(const s of [-1,1]){
  const mount=part('condenser',[CX,55+capY,s*52.5],[0,415,s*47],tec)
  mount.userData.tec=true
  mount.rotation.x=-s*.63
  if(s<0)mount.rotation.y=Math.PI
  // Outward normal has both vertical and horizontal components.
 }
 const tubes=part('cooling',[CX,capY,0],[0,381,0])
 const ports=part('power',[0,0,0],[0,0,-108])
 for(const s of [-1,1])junction(tubes,s)
 const blue=[],plumbing={branches:{1:{},[-1]:{}}}
 function adaptive(id,mat,r,points){
  const obj=mesh(harness,new T.BufferGeometry(),mat)
  obj.userData.id=id
  blue.push({obj,r,points})
  return points
 }
 for(const s of [-1,1])for(const j of [-1,1]){
  plumbing.branches[s][j]=adaptive('cooling',m.hose,4,[
   [CX+35*j,capY+60,s*60,0,415,s*47],[CX+63*j,capY+60,s*60,0,415,s*47],
   [CX+96*j,capY+56,s*47,0,395,s*24],[CX+102*j,capY+51,s*29,0,381,0],[CX+102*j,capY+51,s*21,0,381,0]])
 }
 plumbing.delivery=adaptive('cooling',m.hose,4,[[CX-102,capY+36,0,0,381,0],[-266,253,-23,0,274,0],[-265,175,-116,0,155,0],[-218,107,-165,0,78,-22],[-44,75,-164,0,0,-102],[212,77,-151,0,0,-105],[248,57,-92,0,0,-108],[246,38,92,0,0,-108],[211,36,142,0,0,-108],[179,36,136,0,0,-108],[179,36,111,0,0,-108]])
 plumbing.returnLine=adaptive('cooling',m.hose,4,[[CX+102,capY+36,0,0,381,0],[-53,278,-35,0,320,0],[-64,250,-110,0,260,0],[-134,222,-123,0,220,0],[-158,200,-107,0,188,0],[-158,177,-107,0,168,0]])
 plumbing.suction=adaptive('cooling',m.hose,4,[[151,36,111,0,0,-108],[151,36,155,0,0,-108],[202,27,177,0,0,-90],[265,14,128,0,0,-64],[289,9,47,0,0,-50]])
 plumbing.drain=adaptive('chambers',m.yellow,3,[[CX,214,97,0,244,0],[CX,211,106,0,238,0],[CX,191,106,0,188,0],[CX,175,106,0,168,0]])
 for(let j=0;j<2;j++){
  adaptive('body',m.yellow,1.22,[[-190+j*2.4,179,106,0,168,0],[-198,209+j*3,122,0,150,0],[-236-j*4,214,128,0,135,0],[-248-j*5,155,140,0,94,0],[-219,43+j*12,145,0,13,0],[-165,19+j*5,139],[-119,20+j*3,134],[-86,29+j*9,127]])
 }
 for(let j=0;j<5;j++){
  adaptive('body',[m.red,m.blue,m.black,m.red,m.white][j],1.21,[
   [-68+j*1.7,capY+6,54,0,381,0],[-70+j*2,capY-14,84,0,336,0],[-71+j*2,220,91,0,254,0],[-74+j*2,183,102,0,168,0],[-77+j*2,178,130,0,168,0],[-92-j*3,155,145,0,135,0],[-107-j*4,110-j*6,143,0,50,0],[-104-j*2,104-j*10,134],[-86,96-j*9.5,131]])
 }
 for(let j=0;j<4;j++){
  const clip=part('body',[-67,capY+3-j*23,84+j*3],[0,369-j*43,0])
  box(clip,m.lip,0,0,0,16,4,10,1.8)
 }
 // Short feedthroughs on the front wall, with strain relief on the dry side.
 for(const x of [151,179]){
  cyl(ports,m.black,x,36,122,8,8,'z',12)
 }
 for(let j=0;j<4;j++){
  const x=52+j*8
  adaptive('board',[m.black,m.red,m.blue,m.black][j],1.12,[
   [58+j*10,22,-32,0,0,193],[x,34,-36,0,0,193],[x+43,38,-36,0,0,193],
   [118+j*2,35,-19,0,0,193],[119+j*2,20,78,0,0,193],[104,13,112,0,0,193],
   [-52,14+j*2,114,0,0,193],[-69,47+j*9.5,120,0,0,193]])
 }
 for(let j=0;j<3;j++){
  adaptive('board',[m.yellow,m.blue,m.black][j],.85,[
    [-67+j*2.54,19,97,0,0,193],[-64+j*3,26,107,0,0,193],[-70,74+j*8,119,0,0,193]])
 }

 const update=(t,focus,hidden)=>{
  for(const [g,a,b] of motion){
   g.position.copy(a).addScaledVector(b,t)
   g.visible=(!focus||focus===g.userData.id)&&!hidden.has(g.userData.id)
   if(focus==='condenser')g.position.y-=t*280
   if(focus==='cooling'&&(g.userData.tec||g.userData.pump))g.visible=true

   if(focus==='body')g.position.y-=t*36
   if(focus==='power'||focus==='board'||focus==='chambers'||focus==='basin')g.position.copy(a)
  }
  for(const {obj,r,points} of blue){
   const id=obj.userData.id
   obj.visible=(!focus||focus===id)&&!hidden.has(id)
   if(focus==='chambers'&&id==='chambers')obj.visible=false
   if(focus==='board'&&id==='board')obj.visible=false
   if(!obj.visible||obj.userData.t===t)continue
   obj.userData.t=t
   const p=points.map(([x,y,z,dx=0,dy=0,dz=0])=>v(x+t*dx,y+t*dy,z+t*dz))
   obj.geometry.dispose()
   obj.geometry=new T.TubeGeometry(new T.CatmullRomCurve3(p),points.length*6,r,10)
  }
 }
 update(0,null,new Set())
 return {update,components,plumbing}
}
