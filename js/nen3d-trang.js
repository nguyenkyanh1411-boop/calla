/* Nền 3D cho TẤT CẢ các phần bên dưới đầu trang (16/12/2026).
   Một khung vẽ cố định nằm SAU chữ nhưng TRÊN màu nền các phần: hoa calla vàng hai mép,
   vòng vàng xoay, ngọc trai và bụi vàng trôi theo khi kéo trang (càng gần càng trôi nhanh).
   Đầu trang đã có nền 3D riêng nên lớp này ẩn khi đầu trang còn trên màn hình. */
(function(){
var cv=document.createElement('canvas');cv.id='nen3d-trang';cv.setAttribute('aria-hidden','true');document.body.appendChild(cv);
var hero=document.getElementById('video-moi')||document.querySelector('[data-nen3d]');

function need(cb){if(window.THREE)return cb();
 var ex=document.querySelector('script[src*="three.min.js"]');
 if(ex){var n=0,t=setInterval(function(){if(window.THREE){clearInterval(t);cb()}else if(++n>40)clearInterval(t)},150);return}
 var s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';s.onload=cb;document.head.appendChild(s)}
function start(){need(function(){try{run()}catch(e){cv.style.display='none'}})}
if(document.readyState==='complete')setTimeout(start,900);else addEventListener('load',function(){setTimeout(start,900)});

function calla(T,mat,mobile){
 var U=mobile?36:56,V=mobile?26:40,pos=[],idx=[],i,j,u,v;
 for(j=0;j<=V;j++){v=j/V;for(i=0;i<=U;i++){u=i/U;var span=1.1-.32*v,th=(u-.5)*2*Math.PI*span,edge=Math.abs(u-.5)*2;
  var r=.09+.66*Math.pow(v,1.7)+.28*Math.pow(v,4)*edge*edge,y=v*1.9+.85*Math.pow(v,3)*Math.pow((1+Math.cos(th))/2,8)-.3*v*v*Math.pow(edge,3);
  pos.push(r*Math.sin(th),y,-r*Math.cos(th))}}
 for(j=0;j<V;j++)for(i=0;i<U;i++){var q=j*(U+1)+i,w=q+U+1;idx.push(q,w,q+1,w,w+1,q+1)}
 var g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();
 var G=new T.Group(),inner=new T.Group();inner.add(new T.Mesh(g,mat));
 var sp=new T.Mesh(new T.CylinderGeometry(.045,.075,1.15,16),new T.MeshStandardMaterial({color:0xf2cf74,metalness:.8,roughness:.45}));sp.position.set(0,.75,-.05);sp.rotation.x=-.12;inner.add(sp);
 var c=new T.CatmullRomCurve3([new T.Vector3(0,.05,0),new T.Vector3(.05,-1,.05),new T.Vector3(.25,-2.2,.15),new T.Vector3(.5,-3.4,.1)]);
 inner.add(new T.Mesh(new T.TubeGeometry(c,30,.065,10),mat));inner.rotation.x=.35;inner.position.y=-.6;G.add(inner);return G}

function run(){
 var T=window.THREE;if(!T)return;
 var still=matchMedia('(prefers-reduced-motion: reduce)').matches,mobile=innerWidth<820;
 var R=new T.WebGLRenderer({canvas:cv,antialias:!mobile,alpha:true});
 R.setPixelRatio(Math.min(devicePixelRatio,mobile?1.25:1.75));R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.05;
 var cam=new T.PerspectiveCamera(32,1,.1,100);cam.position.set(0,0,12);var S=new T.Scene();

 // Ánh sáng phản chiếu cho kim loại vàng
 var es=new T.Scene(),g=new T.SphereGeometry(10,32,16),p=g.attributes.position,a=new T.Color(0xf0dcb8),b=new T.Color(0x5a4126),t=new T.Color(),c=[],i;
 for(i=0;i<p.count;i++){t.copy(b).lerp(a,(p.getY(i)/10+1)/2);c.push(t.r,t.g,t.b)}
 g.setAttribute('color',new T.Float32BufferAttribute(c,3));es.add(new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.BackSide})));
 [[0,6,4,7,1.5,4,0xffffff],[-7,1,3,1.5,6,2,0xffffff],[6,-2,5,2,2,1.5,0xffe2b8]].forEach(function(l){var m=new T.Mesh(new T.PlaneGeometry(l[3],l[4]),new T.MeshBasicMaterial({color:new T.Color(l[6]).multiplyScalar(l[5]),side:T.DoubleSide}));m.position.set(l[0],l[1],l[2]);m.lookAt(0,0,0);es.add(m)});
 S.environment=new T.PMREMGenerator(R).fromScene(es,.03).texture;
 S.add(new T.HemisphereLight(0xfff4e6,0xb08a5a,.5));var d=new T.DirectionalLight(0xffffff,1.3);d.position.set(3,5,6);S.add(d);

 var gold=new T.MeshStandardMaterial({color:0xd6a44a,metalness:1,roughness:.26,side:T.DoubleSide});
 // Vật thể theo chiều dài trang: mỗi vật có vị trí "trên trang" (py, tính bằng màn hình) và độ sâu (sp = tốc độ trôi)
 var O=[];function add(m,side,py,sp,s,spin){m.userData={side:side,py:py,sp:sp,s:s,spin:spin,ph:Math.random()*6.28};O.push(m);S.add(m)}
 // Hoa calla: so le trái/phải, cứ khoảng 1,6 màn hình một bông
 for(i=0;i<(mobile?6:9);i++)add(calla(T,gold,mobile),i%2?1:-1,1.1+i*1.6,1,mobile?.42:.62,0);
 // Vòng vàng xoay
 var tg=new T.TorusGeometry(1,.06,16,64);
 for(i=0;i<(mobile?4:7);i++)add(new T.Mesh(tg,gold),i%2?-1:1,1.9+i*2.2,.8,mobile?.32:.5,1);
 // Ngọc trai
 var pearl=new T.MeshPhysicalMaterial({color:0xfff7ef,roughness:.15,metalness:0,clearcoat:1,clearcoatRoughness:.08}),pg=new T.SphereGeometry(1,24,18);
 for(i=0;i<(mobile?14:26);i++)add(new T.Mesh(pg,pearl),Math.random()<.5?-1:1,.8+Math.random()*14,.6+Math.random()*.8,.08+Math.random()*.16,2);

 // Bụi vàng phủ cả màn hình
 var dc=document.createElement('canvas');dc.width=dc.height=64;var x=dc.getContext('2d'),rg=x.createRadialGradient(32,32,0,32,32,32);rg.addColorStop(0,'rgba(255,255,255,1)');rg.addColorStop(.3,'rgba(255,255,255,.6)');rg.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=rg;x.fillRect(0,0,64,64);
 var dg=new T.BufferGeometry(),dp=[];for(i=0;i<(mobile?60:120);i++)dp.push((Math.random()-.5)*16,(Math.random()-.5)*9,(Math.random()-.5)*5);
 dg.setAttribute('position',new T.Float32BufferAttribute(dp,3));
 var D=new T.Points(dg,new T.PointsMaterial({color:0xd9a94a,size:.07,map:new T.CanvasTexture(dc),transparent:true,opacity:.85,depthWrite:false,blending:T.AdditiveBlending}));S.add(D);

 var vw=1,vh=1,H=innerHeight;
 function place(){var W=innerWidth;H=innerHeight;R.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();vh=2*Math.tan(T.MathUtils.degToRad(cam.fov/2))*cam.position.z;vw=vh*cam.aspect;mobile=W<820}
 addEventListener('resize',place);place();

 function draw(tt,dt){
  var sc=scrollY/H; // đã kéo bao nhiêu màn hình
  O.forEach(function(m){var o=m.userData,y=(o.py-sc*o.sp);
   // ngọc trai lặp lại liên tục; hoa và vòng giữ đúng chỗ của nó trên trang
   if(o.spin===2){var span=15;y=((y%span)+span)%span-1;}
   var edgeX=mobile?.47:.42; // sát mép, chừa phần giữa cho chữ
   var xx=o.side*vw*(o.spin===2?(.3+(o.ph%1)*.18):edgeX);
   m.position.set(xx,(.5-y)*vh+Math.sin(tt*.6+o.ph)*.15,o.spin===2?-1-(o.ph%2):-.5);
   var k=o.s*vh/4.2*(o.spin===0?1.6:1);m.scale.setScalar(k);
   if(o.spin===0){m.rotation.y=.6*Math.sin(tt*.35+o.ph);m.rotation.z=-o.side*.35+Math.sin(tt*.5+o.ph)*.05;}
   else if(o.spin===1){m.rotation.x=tt*.4+o.ph;m.rotation.y=tt*.25;}
   m.visible=y>-.6&&y<1.6});
  var ap=D.geometry.attributes.position;for(var n=0;n<ap.count;n++){var yy=ap.getY(n)+dt*.25*(.5+(n%7)/7);if(yy>4.5)yy=-4.5;ap.setY(n,yy)}ap.needsUpdate=true;
  R.render(S,cam)}

 // Ẩn khi đầu trang (đã có 3D riêng) còn chiếm phần lớn màn hình
 var heroVis=false;if(hero)new IntersectionObserver(function(e){heroVis=e[0].intersectionRatio>.5;cv.classList.toggle('on',!heroVis)},{threshold:[0,.5,1]}).observe(hero);else cv.classList.add('on');
 if(still){draw(2,0);addEventListener('scroll',function(){draw(2,0)},{passive:true});return}
 var last=performance.now(),tt=0;
 (function loop(now){requestAnimationFrame(loop);var dt=Math.min(.05,((now||last)-last)/1000);last=now||last;if(document.hidden||heroVis)return;tt+=dt;draw(tt,dt)})();
}
})();
