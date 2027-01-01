const $=s=>document.querySelector(s),nav=$('nav'),pen=$('.pen'),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'))
function draw(){
let c=$('canvas'),x=c.getContext('2d');x.scale(2,2)
let path=new Path2D('M 508 108 C 430 18 115 174 128 283 C 147 407 551 103 514 279 C 482 432 33 439 104 299 C 166 176 539 434 389 530 C 312 579 158 553 202 499 Q 225 467 306 456')
let line=document.createElementNS('http://www.w3.org/2000/svg','path');line.setAttribute('d','M508 108 C430 18 115 174 128 283 C147 407 551 103 514 279 C482 432 33 439 104 299 C166 176 539 434 389 530 C312 579 158 553 202 499 Q225 467 306 456')
let L=line.getTotalLength()
x.filter='blur(24px)';x.fillStyle='#32139444';x.beginPath();x.ellipse(305,578,172,13,0,0,7);x.fill();x.filter='none'
for(let i=0;i<L;i+=.65){let a=line.getPointAtLength(i),b=line.getPointAtLength(i+1),r=(33+11*Math.sin(i/145))*Math.min(1,.05+i/185,.07+(L-i)/155),t=Math.atan2(b.y-a.y,b.x-a.x),h=.33+.19*Math.cos(t+i/110),g=x.createLinearGradient(0,-r,0,r)
;['#2d068e','#6030ff','#bfaaff','#875aff','#5020ef','#290490','#8059ff'].forEach((v,j)=>g.addColorStop([0,h*.55,h,h+.09,.72,.94,1][j],v))
x.save();x.translate(a.x,a.y);x.rotate(t);x.fillStyle=g;x.fillRect(-1.2,-r,2.5,2*r);x.restore()}
}
function motion(){
let box=$('.art').getBoundingClientRect(),u=Math.max(0,Math.min(1,(scrollY-Math.max(0,box.top+scrollY-innerHeight*.32))/420)),X=box.left+box.width*.51,Y=box.top+box.height*.76,angle=32,scale=Math.min(1,box.width/parseFloat(getComputedStyle(pen).width)/9)
if(!reduce){X+=(innerWidth*.95-X)*u;Y+=(innerHeight*.68-Y)*u;angle-=24*u;scale+=(.35-scale)*u}
let ink=$('#ink')
if(ink){let b=ink.ownerSVGElement.getBoundingClientRect(),f=reduce?1:Math.max(0,Math.min(1,(innerHeight-b.top-60)/Math.min(390,innerHeight*.55))),L=ink.getTotalLength(),p=ink.getPointAtLength(f*L);ink.style.strokeDasharray=L;ink.style.strokeDashoffset=L*(1-f)
if(f>0&&!reduce){let k=Math.min(1,f*10);X+=(b.left+p.x*b.width/340-X)*k;Y+=(b.top+p.y*b.height/110-Y)*k;angle+=22*k}}
pen.style.transform='translate(-50%,-100%) rotate('+angle+'deg) scale('+scale+')';pen.style.left=X+'px';pen.style.top=Y+'px'
}
onscroll=onresize=motion;onpointermove=e=>{if(!reduce)$('canvas').style.transform='rotateY('+((e.clientX/innerWidth-.5)*14)+'deg) rotateX('+((.5-e.clientY/innerHeight)*10)+'deg)'};draw();motion();document.fonts.ready.then(motion);document.addEventListener("toggle",motion,true);
