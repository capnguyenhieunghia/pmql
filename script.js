/* ====== NỘI DUNG (sửa ở đây) ====== */
const NAME='Thu Xuân';
const PHOTOS=['img1.jpg','img2.jpg','img3.jpg','img4.jpg','img5.jpg','img6.jpg'];
const LETTER_TITLE='Em yêu à,';
const LETTER=
'Hôm nay là một ngày vô cùng đặc biệt – ngày mà một người tuyệt vời như em xuất hiện trên thế giới này. Anh chỉ muốn nói rằng, gặp được em là điều may mắn nhất trong cuộc đời anh.\n\n'+
'Chúc em luôn xinh đẹp, hạnh phúc và mãi ở bên anh như bây giờ. Dù sau này có chuyện gì xảy ra, anh vẫn sẽ luôn nắm tay em thật chặt.';
const SIGN='Anh của em 💖';
const WISHES=['Chúc em luôn xinh đẹp 🌸','Chúc em mỗi ngày đều hạnh phúc 💖','Mãi ở bên anh như bây giờ 🥰','Anh sẽ luôn nắm tay em thật chặt 🤝','Gặp được em là điều may mắn nhất của anh ✨','Happy Birthday, Thu Xuân! 🎂'];
/* =================================== */

const $=s=>document.querySelector(s),bgm=$('#bgm');
const cv=$('#fx'),cx=cv.getContext('2d');let P=[],last=0,timers=[];
const rnd=(a,b)=>a+Math.random()*(b-a),later=(f,ms)=>timers.push(setTimeout(f,ms));
const COL=['#ff6fa8','#ff9ec4','#ffd1a6','#ffe66d','#c3a6ff','#ffffff'];
function size(){const d=devicePixelRatio||1;cv.width=innerWidth*d;cv.height=innerHeight*d;cx.setTransform(d,0,0,d,0,0)}
addEventListener('resize',size);size();

function hp(x,y,s){cx.beginPath();cx.moveTo(x,y+s/4);cx.bezierCurveTo(x,y-s/4,x-s/2,y-s/4,x-s/2,y+s/8);cx.bezierCurveTo(x-s/2,y+s/2,x,y+s*.7,x,y+s*.9);cx.bezierCurveTo(x,y+s*.7,x+s/2,y+s/2,x+s/2,y+s/8);cx.bezierCurveTo(x+s/2,y-s/4,x,y-s/4,x,y+s/4);cx.fill()}
function floatHeart(){P.push({t:'f',x:rnd(0,innerWidth),y:innerHeight+20,s:rnd(10,24),vy:rnd(-1.3,-.5),ph:rnd(0,6),c:COL[Math.floor(rnd(0,3))],a:rnd(.35,.8)})}
function heartBurst(x,y,n=46){for(let i=0;i<n;i++){const a=Math.PI*2*i/n+rnd(-.2,.2),v=rnd(2,8);P.push({t:'b',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-2,s:rnd(10,26),l:1,c:COL[Math.floor(rnd(0,4))]})}
  for(let i=0;i<20;i++){const a=rnd(0,6.28),v=rnd(1,5);P.push({t:'k',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1,c:'#fff'})}}
function confetti(n=110){for(let i=0;i<n;i++)P.push({t:'c',x:innerWidth/2,y:innerHeight*.45,vx:rnd(-10,10),vy:rnd(-14,-2),r:rnd(0,6),w:rnd(6,11),l:1,c:COL[Math.floor(rnd(0,COL.length))]})}
function loop(now){
  cx.clearRect(0,0,innerWidth,innerHeight);
  if(now-last>380){floatHeart();last=now}
  P=P.filter(p=>{
    if(p.t==='f'){p.y+=p.vy;p.x+=Math.sin(now/700+p.ph)*.6;cx.globalAlpha=p.a;cx.fillStyle=p.c;hp(p.x,p.y,p.s);return p.y>-40}
    if(p.t==='b'){p.x+=p.vx;p.y+=p.vy;p.vy+=.14;p.vx*=.985;p.l-=.011;cx.globalAlpha=Math.max(p.l,0);cx.fillStyle=p.c;hp(p.x,p.y,p.s*Math.max(p.l,.3));return p.l>0}
    if(p.t==='k'){p.x+=p.vx;p.y+=p.vy;p.vy+=.08;p.l-=.02;cx.globalAlpha=Math.max(p.l,0);cx.fillStyle=p.c;cx.fillRect(p.x,p.y,3,3);return p.l>0}
    p.x+=p.vx;p.y+=p.vy;p.vy+=.35;p.vx*=.98;p.r+=.2;p.l-=.008;cx.globalAlpha=Math.max(p.l,0);cx.fillStyle=p.c;cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.fillRect(-p.w/2,-3,p.w,6);cx.restore();return p.l>0&&p.y<innerHeight+20;
  });
  cx.globalAlpha=1;requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

function scene(html){const s=$('#scene');s.innerHTML='<div class="scene">'+html+'</div>';return s}
function type(el,text,sp,done){el.classList.add('caret');let i=0;(function t(){el.textContent=text.slice(0,++i);if(i<text.length)timers.push(setTimeout(t,sp));else{el.classList.remove('caret');done&&done()}})()}

/* 1. màn bắt đầu */
function start(){
  timers.forEach(clearTimeout);timers=[];
  const s=scene('<div class="big">Gửi riêng em</div><div class="name"></div><button class="beat" aria-label="Chạm để bắt đầu">💝</button><div class="hint">Chạm vào trái tim để bắt đầu</div>');
  s.querySelector('.name').textContent=NAME;
  s.querySelector('.beat').onclick=(e)=>{heartBurst(e.clientX,e.clientY,36);gift()};
}
/* 2. hộp quà rơi xuống ghép lại */
function gift(){
  const s=scene('<div class="gift"><div class="p base"></div><div class="p vr"></div><div class="p lid top"></div><div class="p lr top"></div><div class="p b1 top"></div><div class="p b2 top"></div><div class="glow"></div></div><div class="hint" style="visibility:hidden">Chạm vào hộp quà để mở</div>');
  const g=s.querySelector('.gift'),h=s.querySelector('.hint');
  later(()=>{g.classList.add('ready');h.style.visibility='visible'},2900);
  g.onclick=()=>{
    if(!g.classList.contains('ready'))return;
    g.classList.remove('ready');g.classList.add('open');h.remove();
    bgm.volume=.9;bgm.play().catch(()=>{});$('#snd').hidden=false;
    const r=g.getBoundingClientRect();confetti();heartBurst(r.left+r.width/2,r.top+r.height/2,60);
    later(()=>album(0),1300);
  };
}
/* 3. ảnh */
function album(i){
  const n=PHOTOS.length/2,a=PHOTOS[i*2],b=PHOTOS[i*2+1];
  const s=scene('<div class="book"><div class="pol l"><div class="im"><img alt="" src="'+a+'"></div></div><div class="pol r"><div class="im"><img alt="" src="'+b+'"></div></div></div><div class="nav"><button class="ghost" id="pv">‹ Trước</button><span>'+(i+1)+' / '+n+'</span><button id="nx">'+(i===n-1?'Đọc thư 💌':'Tiếp ›')+'</button></div>');
  const pv=s.querySelector('#pv');pv.style.visibility=i?'visible':'hidden';pv.onclick=()=>album(i-1);
  s.querySelector('#nx').onclick=(e)=>{heartBurst(e.clientX,e.clientY,26);i===n-1?letter():album(i+1)};
}
/* 4. thư */
function letter(){
  const s=scene('<div class="paper"><h3></h3><p></p><div class="sig"></div></div><div class="nav"><button id="nx" style="visibility:hidden">Nhận lời chúc 🎈</button></div>');
  s.querySelector('h3').textContent=LETTER_TITLE;
  type(s.querySelector('p'),LETTER,42,()=>{s.querySelector('.sig').textContent=SIGN;s.querySelector('#nx').style.visibility='visible'});
  s.querySelector('#nx').onclick=wishes;
}
/* 5. lời chúc bay lên, dừng lại, chạm để nổ tung thành trái tim */
function wishes(){
  const s=scene('<div class="top-hint">Chạm vào lời chúc để nó nổ tung 💥</div>');
  const root=s.querySelector('.scene');let active=0,spawned=0;
  const check=()=>{if(spawned===WISHES.length&&active===0)later(final,700)};
  WISHES.forEach((w,i)=>later(()=>{
    const d=document.createElement('div');d.className='wish';d.textContent=w;
    d.style.left=rnd(10,Math.max(11,innerWidth-Math.min(innerWidth*.72,300)-10))+'px';
    root.appendChild(d);active++;spawned++;
    const done=()=>{if(d.isConnected){d.remove();active--;check()}};
    d.onclick=()=>{const r=d.getBoundingClientRect();heartBurst(r.left+r.width/2,r.top+r.height/2,50);done()};
    d.addEventListener('animationend',done);
  },i*2300+400));
}
/* 6. kết */
function final(){
  const s=scene('<div class="big">Happy Birthday</div><div class="name"></div><p style="max-width:300px;opacity:.9">Chúc mừng sinh nhật em yêu 💖</p><button class="ghost" id="again" style="margin-top:14px">↻ Xem lại</button>');
  s.querySelector('.name').textContent=NAME;
  s.querySelector('#again').onclick=()=>{timers.forEach(clearTimeout);timers=[];gift()};
  (function fw(){heartBurst(rnd(60,innerWidth-60),rnd(80,innerHeight*.5),40);timers.push(setTimeout(fw,rnd(600,1200)))})();
}
$('#snd').onclick=e=>{bgm.paused?bgm.play():bgm.pause();e.target.textContent=bgm.paused?'🔇':'🔊'};
start();
