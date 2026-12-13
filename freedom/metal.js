import * as T from './three.module.min.js';

// Plane z=0 is the dial. Its transparent middle looks straight through to the photograph.
export function mount(host,hero,reduced){
  const canvas=document.createElement('canvas');
  const context=canvas.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true});
  if(!context)return null;
  const renderer=new T.WebGLRenderer({canvas,context,alpha:true,antialias:true});
  renderer.setClearColor(0,0);
  renderer.toneMapping=T.ACESFilmicToneMapping;
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(22,1,.1,30);
  camera.position.z=1.08/Math.tan(11*Math.PI/180);
  const bezel=new T.Group();scene.add(bezel);
  const studio=document.createElement('canvas');
  studio.width=512;studio.height=256;
  const light=studio.getContext('2d'),gradient=light.createLinearGradient(0,0,0,256);
  ['#fff9ea','#f8ecdc','#ffca76','#644132','#162033','#d2b67e','#705450','#fdf5de'].forEach((c,i)=>gradient.addColorStop(i/7,c));
  light.fillStyle=gradient;light.fillRect(0,0,512,256);
  for(let x=6;x<512;x+=83){
    light.fillStyle='#fffefb';light.fillRect(x,40,14,156);
    light.fillStyle='#291b10';light.fillRect(x+20,48,6,148);
  }
  const env=new T.CanvasTexture(studio);
  env.mapping=T.EquirectangularReflectionMapping;env.colorSpace=T.SRGBColorSpace;
  scene.environment=env;
  const gold=new T.MeshStandardMaterial({color:0xfcc477,metalness:.97,roughness:.21,envMapIntensity:1.42});
  const pale=new T.MeshStandardMaterial({color:0xffd992,metalness:.93,roughness:.15,envMapIntensity:1.6});
  const bronze=new T.MeshStandardMaterial({color:0xae622a,metalness:.86,roughness:.29});
  function torus(r,t,z,m){
    const mesh=new T.Mesh(new T.TorusGeometry(r,t,12,256),m);
    mesh.position.z=z;bezel.add(mesh);
  }
  torus(.982,.014,.004,gold);
  torus(.991,.004,.016,pale);
  torus(.963,.009,.014,bronze);
  torus(.955,.004,.023,pale);
  torus(.753,.006,.02,gold);
  torus(.746,.003,.023,pale);
  // Knurled edge and individual raised indexes reflect the moving softbox.
  function machine(n,r,w,h,d,z,material,skip=[]) {
    const mesh=new T.InstancedMesh(new T.BoxGeometry(w,h,d),material,n-skip.length);
    const tool=new T.Object3D();
    for(let i=0,j=0;i<n;i++){
      if(skip.includes(i))continue;
      const t=i*Math.PI*2/n;
      tool.position.set(Math.sin(t)*r,Math.cos(t)*r,z);
      tool.rotation.z=-t;tool.updateMatrix();mesh.setMatrixAt(j++,tool.matrix);
    }
    bezel.add(mesh);
  }
  machine(420,.992,.006,.012,.024,-.01,bronze);
  machine(12,.862,.01,.079,.012,.018,pale,[0,6,9]);
  const glass=new T.Mesh(new T.RingGeometry(.755,.958,256),new T.MeshPhysicalMaterial({
    transparent:true,opacity:.14,color:0xffbc6b,roughness:.17,metalness:.18,
    clearcoat:.97,clearcoatRoughness:.15,ior:1.52,depthWrite:false
  }));
  bezel.add(glass);
  const sun=new T.DirectionalLight(0xffefc9,3);
  sun.position.set(-4,4,2);scene.add(sun);
  const streak=new T.PointLight(0xfff8e4,3,4,2);
  scene.add(streak);
  let x=0,y=0,visible=true,last=-1,raf;
  function draw(t){
    if(!visible||document.hidden||reduced.matches||context.isContextLost())return;
    raf=requestAnimationFrame(draw);
    if(t-last<42)return;
    last=t;
    streak.position.set(.92*Math.cos(t*.00028+x),.92*Math.sin(t*.00028+y),.29);
    sun.position.set(-3+x*3,3-y*3,2.6);
    bezel.rotation.x=-.026+y*.022;bezel.rotation.y=.035+x*.026;
    renderer.render(scene,camera);
  }
  function refresh(){
    cancelAnimationFrame(raf);
    canvas.hidden=reduced.matches||context.isContextLost();
    if(!canvas.hidden)raf=requestAnimationFrame(draw);
  }
  new ResizeObserver(()=>{
    const size=Math.min(1400,Math.round(host.offsetWidth*Math.min(2,window.devicePixelRatio)));
    if(size>0)renderer.setSize(size,size,false);
  }).observe(host);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;refresh()}).observe(hero);
  reduced.addEventListener('change',refresh);
  document.addEventListener('visibilitychange',refresh);
  canvas.addEventListener('webglcontextlost',refresh);
  canvas.addEventListener('webglcontextrestored',refresh);
  host.append(canvas);refresh();
  return (a,b)=>{x=a;y=b};
}
