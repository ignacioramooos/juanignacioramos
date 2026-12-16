import {asset} from './assets.js'
import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries, toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js'

export const v=(...a)=>new T.Vector3(...a)
export function group(parent,x=0,y=0,z=0){
 const g=new T.Group()
 g.position.set(x,y,z)
 parent.add(g)
 return g
}
export function texture(w,h,paint){
 const c=document.createElement('canvas')
 c.width=w;c.height=h
 paint(c.getContext('2d'),w,h)
 const t=new T.CanvasTexture(c)
 t.colorSpace=T.SRGBColorSpace
 t.anisotropy=8
 return t
}
export const plastic=(color,roughness=.5,metalness=.03,more={})=>new T.MeshStandardMaterial({color,roughness,metalness,...more})
const clear=(color,opacity,shine)=>new T.MeshPhongMaterial({color,opacity,transparent:true,depthWrite:false,side:T.DoubleSide,specular:0xffffff,shininess:shine})
export const m={
 glass:clear(0xb6d8ee,.24,80),lip:clear(0xd6e5ef,.51,55),seal:plastic(0xf0eee3,.56),
 water:clear(0x3089a6,.30,95),ink:plastic(0x181e28,.58),black:plastic(0x0d1218,.44),
 white:plastic(0xe9edea,.36),steel:plastic(0xb2bec9,.26,.83),copper:plastic(0xe18852,.29,.78),
 gold:plastic(0xe4b652,.25,.7),red:plastic(0xc12221,.39),blue:plastic(0x164fba,.34),
 yellow:plastic(0xffc500,.36),hose:plastic(0x007fc4,.32),green:plastic(0x08886c,.48),
 led:plastic(0x35daac,.2,.12,{emissive:0x139e72}),rubber:plastic(0x222631,.83),
 pcb:plastic(0x096455),cyan:plastic(0x1975bb,.38),foil:plastic(0xcdd5de,.36,.73,{side:T.DoubleSide}),
 pla:plastic(0x22232a,.54,.09,{side:T.DoubleSide}),foam:plastic(0x677481,.82)
}
// Fine horizontal fused-filament grain locked to local millimetres.
m.pla.onBeforeCompile=s=>{
 s.vertexShader='varying float h;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nh = position.y;')
 s.fragmentShader='varying float h;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb *= 0.97 + 0.18 * sin(h*7.8) * (1.0-smoothstep(0.32,1.2,fwidth(h)));')
}
const cache=new Map()
function geo(key,create){
 if(!cache.has(key))cache.set(key,create())
 return cache.get(key)
}
export function mesh(g,geometry,material,x=0,y=0,z=0){
 const o=new T.Mesh(geometry,material)
 o.position.set(x,y,z)
 if(material.transparent)o.renderOrder=material===m.water?1:material===m.glass?2:3
 g.add(o)
 return o
}
export function box(g,mat,x,y,z,w,h,d,r=0){
 return mesh(g,geo([w,h,d,r].join(),()=>r?new RoundedBoxGeometry(w,h,d,2,r):new T.BoxGeometry(w,h,d)),mat,x,y,z)
}
export function cyl(g,mat,x,y,z,r,h,axis='y',segments=20){
 const o=mesh(g,geo('c'+[r,h,segments].join(),()=>new T.CylinderGeometry(r,r,h,segments)),mat,x,y,z)
 if(axis==='x')o.rotation.z=Math.PI/2
 if(axis==='z')o.rotation.x=Math.PI/2
 return o
}
export function wire(g,mat,r,pts,closed=false){
 const curve=new T.CatmullRomCurve3(pts.map(a=>v(...a)),closed,'centripetal')
 return mesh(g,new T.TubeGeometry(curve,Math.max(16,pts.length*6),r,10,closed),mat)
}
export function line(g,mat,r,a,b){
 const u=v(...a),t=v(...b)
 const o=cyl(g,mat,0,0,0,r,u.distanceTo(t),'y',12)
 o.position.lerpVectors(u,t,.5)
 o.quaternion.setFromUnitVectors(v(0,1,0),t.sub(u).normalize())
 return o
}
export function ring(g,mat,x,y,z,w,d,r,t){
 const a=w/2-r,b=d/2-r
 const s=new T.Shape()
 s.moveTo(a+r,b)
 for(const [i,j,k] of [[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]]){
  s.absarc(i*a,j*b,r,k*Math.PI/2,(k+1)*Math.PI/2,false)
 }
 const points=s.getPoints(6)
 points.pop()
 const c=new T.CurvePath()
 points.forEach((p,i)=>{
  const q=points[(i+1)%points.length]
  c.add(new T.LineCurve3(v(p.x,0,p.y),v(q.x,0,q.y)))
 })
 return mesh(g,new T.TubeGeometry(c,240,t,10,true),mat,x,y,z)
}
export function label(g,text,mat,x,y,z,w,h,front=false){
 const map=texture(512,Math.max(32,Math.round(512*h/w)),(c,a,b)=>{
  c.fillStyle=mat;c.textAlign='center';c.textBaseline='middle'
  c.font='bold '+Math.round(b*.8)+'px monospace';c.fillText(text,a/2,b/2,a)
 })
 const o=mesh(g,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}),x,y,z)
 if(!front)o.rotation.x=-Math.PI/2
 return o
}
// Merge static parts only. Each moving joint retains its own transform.
export function batch(g){
 g.updateWorldMatrix(true,true)
 const inv=g.matrixWorld.clone().invert(),list=new Map()
 g.traverse(o=>{
  if(!o.isMesh||o.material.transparent)return
  const bins=list.get(o.material)||[]
  bins.push(o);list.set(o.material,bins)
 })
 for(const [mat,objects] of list){
  if(objects.length<2)continue
  const pieces=objects.map(o=>{
   const a=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()
   a.deleteAttribute('uv')
   a.applyMatrix4(inv.clone().multiply(o.matrixWorld))
   o.removeFromParent()
   return a
  })
  mesh(g,mergeGeometries(pieces),mat)
 }
}
export async function cad(name){
 const response=await fetch(asset(name+'.bin'))
 if(!response.ok)throw Error('Missing '+name+' mesh')
 const data=await response.arrayBuffer(),n=new Uint32Array(data,0,1)[0]
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(Float32Array.from(new Int16Array(data,4,n*3),x=>x/200),3))
 geometry.setIndex(new T.BufferAttribute(new Uint16Array(data,4+n*6),1))
 const smooth=toCreasedNormals(geometry,Math.PI/5)
 smooth.computeBoundingBox()
 return smooth
}
