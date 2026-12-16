import * as T from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import {waterGuide,steps} from './flow.js'
import { machine } from './machine.js'
import { v, texture } from './geometry.js'

const views={
 all:[[0,185,7],[.63,.61,1],592,700],
 condenser:[[-159,290,0],[.8,.46,1],321,380],
 board:[[10,14,34],[.08,1,.52],184,255],
 cooling:[[0,184,0],[.48,.6,1],545,670],
 chambers:[[-159,80,0],[-.84,1.26,.69],310,376],
 body:[[0,82,0],[.5,.58,1],413,644],
 basin:[[55,113,0],[.4,1,.7],348,474],
 power:[[47,47,0],[.45,.8,1],331,447],
}
const callouts=[
 ['condenser','Condenser',[-163,347,68],[-92,-56],[0,415,47]],
 ['basin','Solar basin',[155,148,-53],[54,-73],[0,99,0]],
 ['board','Control PCB',[43,30,76],[-46,75],[0,0,193]]
]
export async function scene(host,onSelect){
 const renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'high-performance'})
 const canvas=renderer.domElement
 canvas.setAttribute('aria-label','Interactive 3D distiller. Drag to orbit, scroll to zoom, right-drag to pan.')
 canvas.tabIndex=0
 host.prepend(canvas)
 const world=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,1,6000)
 const env=new T.PMREMGenerator(renderer)
 const room=new RoomEnvironment()
 world.environment=env.fromScene(room,.04).texture;env.dispose();room.dispose()
 world.environmentIntensity=.76
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=.95
 renderer.shadowMap.enabled=true
 renderer.shadowMap.type=T.PCFSoftShadowMap
 const light=new T.DirectionalLight(0xfff8e8,2.22)
 light.position.set(-385,920,485)
 light.castShadow=true
 Object.assign(light.shadow.camera,{left:-640,right:640,top:780,bottom:-510,near:20,far:2100})
 light.shadow.mapSize.set(2048,2048);light.shadow.normalBias=.28;light.shadow.bias=-.00032
 world.add(light)
 const rim=new T.DirectionalLight(0xd2e4ff,2.1)
 rim.position.set(240,285,-430);world.add(rim)
 const root=new T.Group()
 world.add(root)
 const model=await machine(root)
 const water=waterGuide(world,model.plumbing)
 let stage=null
 root.traverse(o=>{
  if(o.isMesh&&!o.material.transparent){
   o.castShadow=true;o.receiveShadow=true
  }
 })
 const plane=new T.Mesh(new T.PlaneGeometry(2600,2600),new T.ShadowMaterial({color:0x344863,opacity:.13,depthWrite:false}))
 plane.rotation.x=-Math.PI/2;plane.position.y=-1;plane.receiveShadow=true;world.add(plane)
 const blob=new T.Mesh(new T.PlaneGeometry(785,433),new T.MeshBasicMaterial({transparent:true,depthWrite:false,map:texture(512,256,(c,w,h)=>{
  c.filter='blur(17px)';c.fillStyle='rgba(18,40,56,.29)';c.fillRect(113,56,286,144)
 })}))
 blob.rotation.x=-Math.PI/2;blob.position.y=-.8;world.add(blob)
 const controls=new OrbitControls(camera,canvas)
 controls.enableDamping=true;controls.dampingFactor=.13
 controls.minZoom=.34;controls.maxZoom=12;controls.zoomSpeed=1.1
 controls.autoRotateSpeed=.94
 const anchors=callouts.map(([id,label])=>{
  const b=document.createElement('button')
  b.className='callout';b.innerHTML='<i></i><span>'+label+'</span>';b.onclick=()=>onSelect(id)
  host.append(b);return b
 })
 let w,h,focus=null,amount=0,labels=true,dirty=true,spin=false,active=true
 const hidden=new Set()
 const pos=v(),up=v(0,1,0)
 function updateLabels(){
  callouts.forEach(([id,,xyz,[dx,dy],delta],i)=>{
   const el=anchors[i]
   const p=pos.set(...xyz).addScaledVector(v(...delta),amount).project(camera)
   const x=(1+p.x)*w/2,y=(1-p.y)*h/2
   const off=stage!=null||focus||!labels||w<580||hidden.has(id)||x<10||y<12||x>w-10||y>h-20||amount>.64
   el.hidden=!!off
   if(off)return
   const dir=x+dx<108?1:x+dx>w-148?-1:Math.sign(dx)
   const rx=dir*Math.abs(dx),ry=y+dy<25?-dy:y+dy>h-35?-Math.abs(dy):dy
   el.style.transform='translate('+x+'px,'+y+'px)'
   const line=el.querySelector('i').style
   line.width=Math.hypot(rx,ry)+'px';line.transform='rotate('+Math.atan2(ry,rx)+'rad)'
   el.querySelector('span').style.transform='translate('+rx+'px,'+ry+'px) translate('+(dir===1?'0':'-100%')+',-50%)'
  })
 }
 function frame(){
  if(!w||!h)return
  const [,,height,width]=views[focus||'all']
  const pad=w<610?1.04:1
  const vertical=focus==='condenser'?216:focus==='body'?140:focus==='cooling'?370:focus?0:382
  const span=Math.max(height+vertical*amount,(width+(focus?0:110)*amount)*h/w)*pad
  camera.top=span/2;camera.bottom=-span/2;camera.left=-span*w/h/2;camera.right=-camera.left
  camera.updateProjectionMatrix()
  dirty=true
 }
 function home(direction){
  controls.reset()
  const [target,offset]=views[focus||'all']
  controls.target.set(...target)
  controls.target.y+=rise()*amount
  camera.position.copy(controls.target).addScaledVector(v(...(direction||offset)).normalize(),1600)
  camera.up.copy(up);camera.zoom=1
  frame();controls.update();dirty=true
 }
 function rise(){return focus==='condenser'?42:focus==='body'?65:focus==='cooling'?181:focus?0:181}
 function refresh(){
  model.update(amount,focus,hidden)
  blob.visible=plane.visible=!focus&&amount<.8&&!hidden.has('body')
  blob.material.opacity=1-amount
  renderer.shadowMap.needsUpdate=true;dirty=true
 }
 const observer=new ResizeObserver(()=>{
  w=host.clientWidth;h=host.clientHeight
  if(!w||!h)return
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(w,h)
  frame()
 })
 observer.observe(host)
 controls.addEventListener('change',()=>dirty=true)
 controls.addEventListener('start',()=>{controls.autoRotate=false})
 controls.addEventListener('end',()=>{controls.autoRotate=spin})
 let start
 canvas.addEventListener('pointerdown',e=>start=[e.clientX,e.clientY])
 canvas.addEventListener('dblclick',e=>{
  if(!start||Math.hypot(e.clientX-start[0],e.clientY-start[1])>5)return
  const r=canvas.getBoundingClientRect()
  const ray=new T.Raycaster()
  ray.setFromCamera({x:(e.clientX-r.left)/w*2-1,y:1-(e.clientY-r.top)/h*2},camera)
  const hit=ray.intersectObjects(root.children,true).filter(({object})=>{
   for(let p=object;p;p=p.parent)if(!p.visible)return false
   return true
  })
  const best=hit.find(a=>!a.object.material.transparent)||hit[0]
  if(!best)return
  let p=best.object
  while(p&&!p.userData.id)p=p.parent
  if(p)onSelect(focus?null:p.userData.id)
 })
 let raf = 0, disposed = false
 function draw(){
  if(disposed)return
  if(!active)return
  controls.update()
  if(stage!=null&&water.update(performance.now()))dirty=true
  if(dirty&&w&&h){
   dirty=false
   renderer.render(world,camera)
   updateLabels()
   const axis=host.querySelector('.axis')
   if(axis)axis.style.transform='rotate('+(-controls.getAzimuthalAngle())+'rad)'
  }
  raf = requestAnimationFrame(draw)
 }
 renderer.shadowMap.autoUpdate=false
 refresh();home();draw()
 return {
  home,hidden,refresh,
  flow(i){stage=i;water.show(i);home(steps[i]?.[3])},
  select(id){focus=id;hidden.delete(id);refresh();home()},
  explode(t){
   const y=(t-amount)*rise()
   controls.target.y+=y;camera.position.y+=y
   amount=t;refresh();frame()
  },
  zoom(f){camera.zoom=T.MathUtils.clamp(camera.zoom*f,.34,12);camera.updateProjectionMatrix();dirty=true},
  spin(yes){spin=yes;controls.autoRotate=yes;dirty=true},
  labels(yes){labels=yes;dirty=true},
  pause(yes){if(active===!yes)return;active=!yes;if(active){dirty=true;draw()}},
  dispose(){
   if(disposed)return
   disposed=true
   cancelAnimationFrame(raf)
   observer.disconnect()
   controls.dispose()
   world.traverse(o=>{
    if(o.geometry)o.geometry.dispose()
    if(o.material){
     const mats=Array.isArray(o.material)?o.material:[o.material]
     for(const mat of mats){
      if(mat.map)mat.map.dispose()
      mat.dispose()
     }
    }
   })
   if(world.environment)world.environment.dispose()
   renderer.dispose()
   canvas.remove()
   anchors.forEach(a=>a.remove())
  }
 }
}
