import * as T from './three.js'
const canvas=document.querySelector('canvas')
const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,preserveDrawingBuffer:true})
const scene=new T.Scene(), camera=new T.OrthographicCamera(-4.55,4.55,4.55,-4.55,.1,40)
camera.position.z=12
class Knot extends T.Curve {
 getPoint(t){
  let a=t*2*Math.PI
  return new T.Vector3(Math.sin(a)+2*Math.sin(2*a),Math.cos(a)-2*Math.cos(2*a),-1.18*Math.sin(3*a))
 }
}
const mesh=new T.Mesh(new T.TubeGeometry(new Knot(),420,.91,96,true),new T.ShaderMaterial({
 vertexShader:`varying vec3 N; varying vec2 U;
 void main(){N=normalMatrix*normal;U=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec3 N; varying vec2 U;
 void main(){
 vec3 n=normalize(N);
 vec3 r=reflect(vec3(0,0,-1),n);
 float a=r.y+.35*r.x+.23*sin(5.*r.x+2.*r.z)+.18*r.z;
 float f=pow(1.-abs(n.z),2.);
 vec3 blue=vec3(.27,.23,1.);
 vec3 lilac=vec3(.77,.68,1.);
 vec3 c=mix(vec3(.025,.018,.09),blue,.32+.28*sin(6.*a+3.*r.z));
 c=mix(c,lilac,smoothstep(.12,.73,a));
 c+=vec3(.65,.76,.95)*exp(-abs(a-.52)*12.);
 c+=vec3(.48,.7,1.)*exp(-abs(a+.63)*9.);
 c+=vec3(.99,.53,.39)*exp(-abs(a+.36)*10.)*smoothstep(-.5,.7,r.x);
 c+=vec3(.79,.55,1.)*pow(max(0.,-r.x),7.);
 c*=.62+.38*smoothstep(-.15,.11,a);
 c+=vec3(.6,.75,1.)*f;
 float light=dot(c,vec3(.25,.45,.30));
 c=mix(vec3(.028,.024,.018),vec3(.96,.68,.24),smoothstep(.02,.71,light));
 c=mix(c,vec3(1.,.978,.91),smoothstep(.54,1.04,light));
 c+=.015*sin(U.x*1319.469);
 gl_FragColor=vec4(c,1.);
 }`
}))
scene.add(mesh)
let x=0,y=0,down,visible=true
const motion=matchMedia('(prefers-reduced-motion: reduce)')
function draw(time=0){
 const t=motion.matches?0:time*.00046
 mesh.rotation.set(.28+y+.12*Math.sin(t),-.36+x+.17*Math.sin(t*.8),-.54+.12*Math.cos(t))
 renderer.render(scene,camera)
}
function resize(){
 const size=Math.min(1400,Math.round(canvas.clientWidth*devicePixelRatio))
 renderer.setSize(size,size,false);draw()
}
resize(); canvas.style.opacity=1
window.addEventListener('resize',resize)
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);down=[e.clientX,e.clientY,x,y]}
canvas.onpointermove=e=>{if(down){x=down[2]+(e.clientX-down[0])*.01;y=down[3]+(e.clientY-down[1])*.01;draw()}}
canvas.onlostpointercapture=()=>down=null
canvas.onkeydown=e=>{
 if(!e.key.startsWith('Arrow'))return
 e.preventDefault()
 x+=({ArrowLeft:-.2,ArrowRight:.2}[e.key]||0)
 y+=({ArrowUp:-.2,ArrowDown:.2}[e.key]||0)
 draw()
}
new IntersectionObserver(([entry])=>visible=entry.isIntersecting).observe(canvas)
let last=0
renderer.setAnimationLoop(t=>{if(visible&&!down&&!motion.matches&&t-last>32){draw(t);last=t}})
