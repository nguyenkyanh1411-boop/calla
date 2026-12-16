/* Nền 3D đầu trang Calla: hoa calla mạ vàng + ngọc trai + bụi vàng (chọn 16/12/2026).
   Tải three.js SAU khi trang đã hiện xong để không làm chậm web. Lỗi gì thì vẫn còn nền ngà bằng CSS. */
(function(){
// Trang chủ: hoa đứng cạnh video (.hv-vid). Trang khác: khối có data-nen3d, hoa đứng bên phải.
var hero=document.getElementById('video-moi')||document.querySelector('[data-nen3d]'),cv=document.getElementById('nen3d'),card=hero&&hero.querySelector('.hv-vid');
if(!hero||!cv)return;
function start(){var s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';s.onload=init;document.head.appendChild(s)}
if(document.readyState==='complete')setTimeout(start,300);else addEventListener('load',function(){setTimeout(start,300)});

function init(){try{run()}catch(e){cv.style.display='none'}}
function run(){
 var T=window.THREE;if(!T)return;
 var still=matchMedia('(prefers-reduced-motion: reduce)').matches,mobile=innerWidth<820;
 var R=new T.WebGLRenderer({canvas:cv,antialias:!mobile,alpha:true});
 R.setPixelRatio(Math.min(devicePixelRatio,mobile?1.5:2));R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.05;
 var cam=new T.PerspectiveCamera(32,1,.1,100);cam.position.set(0,0,12);
 var S=new T.Scene();

 // Ánh sáng phản chiếu cho kim loại vàng: quả cầu chuyển màu + vài tấm đèn sáng
 var es=new T.Scene(),g=new T.SphereGeometry(10,32,16),p=g.attributes.position,a=new T.Color(0xf0dcb8),b=new T.Color(0x5a4126),t=new T.Color(),c=[],i;
 for(i=0;i<p.count;i++){t.copy(b).lerp(a,(p.getY(i)/10+1)/2);c.push(t.r,t.g,t.b)}
 g.setAttribute('color',new T.Float32BufferAttribute(c,3));
 es.add(new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.BackSide})));
 [[0,6,4,7,1.5,4,0xffffff],[-7,1,3,1.5,6,2,0xffffff],[6,-2,5,2,2,1.5,0xffe2b8]].forEach(function(l){var m=new T.Mesh(new T.PlaneGeometry(l[3],l[4]),new T.MeshBasicMaterial({color:new T.Color(l[6]).multiplyScalar(l[5]),side:T.DoubleSide}));m.position.set(l[0],l[1],l[2]);m.lookAt(0,0,0);es.add(m)});
 var pm=new T.PMREMGenerator(R);S.environment=pm.fromScene(es,.03).texture;
 S.add(new T.HemisphereLight(0xfff4e6,0xb08a5a,.5));var d=new T.DirectionalLight(0xffffff,1.3);d.position.set(3,5,6);S.add(d);

 // Hoa calla: mo cuộn hình loa, đỉnh nhọn phía sau, mép loe ra; nhuỵ + cuống
 var gold=new T.MeshStandardMaterial({color:0xd6a44a,metalness:1,roughness:.26,side:T.DoubleSide});
 var U=mobile?48:72,V=mobile?34:50,pos=[],idx=[],j,u,v;
 for(j=0;j<=V;j++){v=j/V;for(i=0;i<=U;i++){u=i/U;var span=1.1-.32*v,th=(u-.5)*2*Math.PI*span,edge=Math.abs(u-.5)*2;
  var r=.09+.66*Math.pow(v,1.7)+.28*Math.pow(v,4)*edge*edge,y=v*1.9+.85*Math.pow(v,3)*Math.pow((1+Math.cos(th))/2,8)-.3*v*v*Math.pow(edge,3);
  pos.push(r*Math.sin(th),y,-r*Math.cos(th))}}
 for(j=0;j<V;j++)for(i=0;i<U;i++){var q=j*(U+1)+i,w=q+U+1;idx.push(q,w,q+1,w,w+1,q+1)}
 var lg=new T.BufferGeometry();lg.setAttribute('position',new T.Float32BufferAttribute(pos,3));lg.setIndex(idx);lg.computeVertexNormals();
 var L=new T.Group(),inner=new T.Group();inner.add(new T.Mesh(lg,gold));
 var sp=new T.Mesh(new T.CylinderGeometry(.045,.075,1.15,20),new T.MeshStandardMaterial({color:0xf2cf74,metalness:.8,roughness:.45}));sp.position.set(0,.75,-.05);sp.rotation.x=-.12;inner.add(sp);
 var curve=new T.CatmullRomCurve3([new T.Vector3(0,.05,0),new T.Vector3(.05,-1,.05),new T.Vector3(.25,-2.2,.15),new T.Vector3(.5,-3.4,.1)]);
 inner.add(new T.Mesh(new T.TubeGeometry(curve,40,.065,12),gold));inner.rotation.x=.35;inner.position.y=-.6;L.add(inner);S.add(L);

 // Ngọc trai
 var pearl=new T.MeshPhysicalMaterial({color:0xfff7ef,roughness:.15,metalness:0,clearcoat:1,clearcoatRoughness:.08}),pg=new T.SphereGeometry(1,32,24),P=[];
 for(i=0;i<(mobile?8:14);i++){var m=new T.Mesh(pg,pearl);m.scale.setScalar(.1+Math.random()*.2);m.userData={x:Math.random()-.5,y:(Math.random()-.5)*8,z:-Math.random()*4+1,ph:Math.random()*6.28,sp:.3+Math.random()*.5};P.push(m);S.add(m)}
 // Bụi vàng
 var dc=document.createElement('canvas');dc.width=dc.height=64;var x=dc.getContext('2d'),rg=x.createRadialGradient(32,32,0,32,32,32);rg.addColorStop(0,'rgba(255,255,255,1)');rg.addColorStop(.3,'rgba(255,255,255,.6)');rg.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=rg;x.fillRect(0,0,64,64);
 var dg=new T.BufferGeometry(),dp=[];for(i=0;i<(mobile?70:140);i++)dp.push((Math.random()-.5)*16,(Math.random()-.5)*9,(Math.random()-.5)*5);
 dg.setAttribute('position',new T.Float32BufferAttribute(dp,3));
 var D=new T.Points(dg,new T.PointsMaterial({color:0xd9a94a,size:.08,map:new T.CanvasTexture(dc),transparent:true,depthWrite:false,blending:T.AdditiveBlending}));S.add(D);

 var vw=1;
 function place(){var W=hero.clientWidth,H=hero.clientHeight;if(!W||!H)return;R.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();
  var vh=2*Math.tan(T.MathUtils.degToRad(cam.fov/2))*cam.position.z;vw=vh*cam.aspect;
  if(card){var hr=hero.getBoundingClientRect(),cr=card.getBoundingClientRect(),cx=((cr.left-hr.left+cr.width/2)/W-.5)*vw,cy=(.5-(cr.top-hr.top+cr.height/2)/H)*vh,ch=cr.height/H*vh,cw=cr.width/W*vw;
   // Hoa đứng sát mép trái khung video, nghiêng ra ngoài để luôn nhìn thấy
   var k=ch/4.2;L.scale.setScalar(k);L.position.set(cx-cw*.5-k*.35,cy-ch*.02,-.6);}
  else{var wide=cam.aspect>1.2,k2=vh*(wide?.2:.13);L.scale.setScalar(k2);L.position.set(vw*(wide?.3:.36),wide?-vh*.04:vh*.12,-.6)}
  if(still)draw(2,0)}
 function draw(t,dt){L.rotation.y=.6*Math.sin(t*.35);L.rotation.z=.28+Math.sin(t*.5)*.04;
  P.forEach(function(m){var o=m.userData;m.position.set(o.x*vw,o.y+Math.sin(t*o.sp+o.ph)*.25,o.z)});
  var a=D.geometry.attributes.position;for(var n=0;n<a.count;n++){var yy=a.getY(n)+dt*.25*(.5+(n%7)/7);if(yy>4.5)yy=-4.5;a.setY(n,yy)}a.needsUpdate=true;
  R.render(S,cam)}
 new ResizeObserver(place).observe(hero);place();
 if(still)return;
 var vis=true;new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(hero);
 var last=performance.now(),tt=0;
 (function loop(now){requestAnimationFrame(loop);var dt=Math.min(.05,((now||last)-last)/1000);last=now||last;if(!vis||document.hidden)return;tt+=dt;draw(tt,dt)})();
}
})();
