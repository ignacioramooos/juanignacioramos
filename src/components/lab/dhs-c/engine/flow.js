import * as T from 'three'
import {v} from './geometry.js'

export const steps=[
 ['Intake & cooling','The pump draws from the source. Water splits at the tee, takes heat from both copper blocks and rejoins on the far side.','#0067eb',[-.87,.7,1]],
 ['Filling the wells','The warm return enters the prechamber. A high opening feeds the heater well, which shares water with the shallow solar basin.','#008d86',[-.44,1.25,-1]],
 ['Evaporation','Sunlight warms the black basin. The two submerged heaters add heat in short bursts. Vapor rises through the square opening.','#d96208',[.35,.43,1]],
 ['Collection','Water condenses on the sloped aluminum. Droplets run into the collector and through the spout to the removable receiver.','#007bbc',[-.34,.54,1]]
]
// Explanatory streamlines use the same centrelines as the moving hose meshes.
// Interior passages are shown through the shell for legibility.
export function waterGuide(world,plumbing){
 const overlay=new T.Group()
 world.add(overlay)
 const cone=new T.ConeGeometry(5,13,12)
 const motion=[]
 const up=v(0,1,0),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
 function clear(){
  overlay.children.forEach(o=>{
   if(o.geometry!==cone)o.geometry.dispose()
   o.material.dispose()
  })
  overlay.clear();motion.length=0
 }
 function show(index){
  clear()
  if(index==null)return
  const color=steps[index][2]
  function route(points){
   const curve=new T.CatmullRomCurve3(points.map(p=>v(...p.slice(0,3))))
   const tube=new T.Mesh(new T.TubeGeometry(curve,100,2.2,8),new T.MeshBasicMaterial({color,transparent:true,opacity:.79,depthTest:false,depthWrite:false}))
   tube.renderOrder=10;overlay.add(tube)
   const length=curve.getLength(),count=Math.max(1,Math.round(length/76))
   for(let i=0;i<count;i++){
    const arrow=new T.Mesh(cone,new T.MeshBasicMaterial({color,transparent:true,depthTest:false,depthWrite:false}))
    arrow.renderOrder=11
    overlay.add(arrow)
    motion.push({curve,arrow,phase:(i+.48)/count,length})
   }
  }
  const {suction,delivery,returnLine,branches,drain}=plumbing
  if(index===0){
   route([...suction].reverse().concat([[151,36,82],[179,36,82]],delivery.slice().reverse()))
   for(const s of [-1,1])route(branches[s][-1].slice().reverse().concat(branches[s][1]))
   route(returnLine)
  }
  if(index===1){
   route(returnLine.concat([[-158,137,-108],[-130,137,-79],[-130,137,-42],[-133,122,-13],[-95,122,3],[57,122,8],[200,122,8]]))
  }
  if(index===2){
   route([[108,134,9],[102,152,9],[55,156,6],[-72,156,5],[-139,167,4],[-149,211,2],[-148,280,0],[-152,348,27]])
   route([[-180,134,21],[-177,229,7],[-172,307,-14],[-165,346,-28]])
  }
  if(index===3){
   for(const s of [-1,1])route([[-159,358,27*s],[-159,330,49*s],[-159,291,78*s],[-159,257,77*s],[-159,228,76*s]])
   route([[-159,229,-77],[-216,225,-74],[-236,223,-54],[-236,220,53],[-219,218,75],[-159,214,79],...drain,[-159,41,101]])
  }
 }
 function update(now){
  for(const {arrow,curve,phase,length} of motion){
   const t=(phase+(reduce?0:now*.069/length))%1
   arrow.position.copy(curve.getPointAt(t))
   arrow.quaternion.setFromUnitVectors(up,curve.getTangentAt(t).normalize())
  }
  return motion.length>0&&!reduce
 }
 return {show,update}
}
