// Pose the original transparent sprite by drawing its body, arms and feet separately.
const claudeModel = (() => {
  const button=document.getElementById('model'), canvas=document.getElementById('art');
  const ctx=canvas.getContext('2d'), sprite=new Image();
  const deck=document.getElementById('deck'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let stops=[],active=0,slide=0,frame=0,flight=null,drag=null,suppressClick=false,waveUntil=0,lastPaint=0,facing=1,landedAt=-Infinity;
  sprite.src='media/claude-pixel.png';
  function schedule(){if(!frame&&!document.hidden)frame=requestAnimationFrame(paint)}
  function paint(t){
    frame=0;if(!ctx||!sprite.complete||!sprite.naturalWidth)return;
    if(!reduced.matches && t-lastPaint<(flight?.playState==='running'?24:55)){schedule();return}lastPaint=t;
    const w=button.clientWidth,h=button.clientHeight,d=Math.min(devicePixelRatio||1,2);
    if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)}
    const scale=Math.min(w/150,h/115)*1.04;
    const moving=flight?.playState==='running',j=reduced.matches?0:t*.001;
    const typing=(slide===2||slide===8)&&!moving;
    const waving=!reduced.matches&&!moving&&!typing&&(slide===14||t<waveUntil||j%6>4.4);
    const pointing=!moving && (slide===4 || ([3,5,6,7].includes(slide) && active===1));
    const beat=Math.floor(j*6)%2,bob=moving?-2:Math.round(Math.sin(j*3)*1.5);
    ctx.resetTransform();ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.setTransform(scale*d,0,0,scale*d,w*d/2,h*d/2);ctx.imageSmoothingEnabled=false;
    ctx.fillStyle='rgba(75,48,37,.17)';ctx.beginPath();ctx.ellipse(0,49,53,5,0,0,Math.PI*2);ctx.fill();
    const landingAge=(t-landedAt)/340;
    if(!reduced.matches && landingAge>=0 && landingAge<1){
      ctx.fillStyle='rgba(190,124,84,'+(.65*(1-landingAge))+')';
      for(const side of [-1,1]){
        const spread=side*(40+22*landingAge);
        ctx.fillRect(spread,43-8*Math.sin(Math.PI*landingAge),4,4);
        ctx.fillRect(spread*.82,47-5*Math.sin(Math.PI*landingAge),3,3);
      }
    }
    ctx.translate(0,bob);
    const gaze=pointing&&slide===4?(active===2?-1:1):facing;
    ctx.scale(gaze,1);
    function piece(sx,sy,sw,sh,x,y){ctx.drawImage(sprite,sx,sy,sw,sh,x,y,sw,sh)}
    piece(31,76,85,64,-42,-40);
    piece(31,140,42,22,-42,24+(moving?-5:0));piece(73,140,43,22,0,24+(moving?3:0));
    piece(10,97,21,22,-63,-19+(typing?beat*6:0));
    ctx.save();ctx.translate(42,-17);
    if(waving)ctx.rotate(-.85-(beat*.55));else if(moving)ctx.rotate(-.5);
    if(pointing){
      ctx.fillStyle='#d87050';ctx.fillRect(0,2,24,12);ctx.fillRect(18,-4,13,9);
    }else piece(116,97,21,22,0,typing?6-beat*6:0);ctx.restore();
    if(!reduced.matches&&j%4.7>4.48){ctx.fillStyle='#d87050';ctx.fillRect(-32,-31,12,12);ctx.fillRect(21,-31,12,12);ctx.fillStyle='#24231e';ctx.fillRect(-31,-24,10,3);ctx.fillRect(22,-24,10,3)}
    if(typing){
      ctx.fillStyle='#4e514d';ctx.fillRect(-44,9,84,27);ctx.fillStyle='#272c2a';ctx.fillRect(-40,12,76,19);
      ctx.fillStyle='#f3c29c';ctx.fillRect(-33,17,12,3);ctx.fillRect(-16,17,beat?19:10,3);
      ctx.fillStyle='#888b80';ctx.fillRect(-51,36,99,5)
    }
    if(!reduced.matches)schedule();
  }
  sprite.onload=schedule;
  function place(jump=false){
    const stop=stops[active];if(!stop)return;
    const old=button.getBoundingClientRect(),r=stop.getBoundingClientRect(),d=deck.getBoundingClientRect();
    Object.assign(button.style,{left:r.left-d.left+'px',top:r.top-d.top+'px',width:r.width+'px',height:r.height+'px'});
    if(jump&&!reduced.matches&&old.width){
      // Sample the displayed pose before interrupting the previous leap.
      flight?.cancel();
      const dx=old.x+old.width/2-r.x-r.width/2,dy=old.y+old.height/2-r.y-r.height/2;
      const distance=Math.hypot(dx,dy);
      if(distance<3){schedule();return null}
      if(Math.abs(dx)>6)facing=dx<0?1:-1;
      const height=Math.min(100,17+distance*.17);
      const oldScale=Math.min(2,old.width/Math.max(1,r.width));
      const pose=(x,y,sx,sy,tilt)=>'translate('+x+'px,'+y+'px) rotate('+tilt+'deg) scale('+sx+','+sy+')';
      const frames=[
        {offset:0,transform:pose(dx,dy,oldScale,oldScale,0)},
        {offset:.12,transform:pose(dx,dy+3,oldScale*1.10,oldScale*.84,-3*facing)},
      ];
      for(let n=1;n<=12;n++){
        const u=n/12,arc=4*u*(1-u),size=oldScale+(1-oldScale)*u;
        frames.push({offset:.12+.70*u,transform:pose(dx*(1-u),dy*(1-u)-height*arc,size*(1-.04*arc),size*(1+.09*arc),facing*arc*12)});
      }
      frames.push({offset:.87,transform:pose(0,3,1.13,.83,0)},{offset:.94,transform:pose(0,-2,.97,1.04,0)},{offset:1,transform:'none'});
      flight=button.animate(frames,{duration:Math.min(830,475+distance*.24),easing:'linear'});
      flight.onfinish=()=>{landedAt=performance.now();schedule()};
      schedule();return flight;
    }
    schedule()
  }
  function visit(i,jump=true){
    active=i;
    const shapes=['orbit','cube','screen','screen','steps','globe','cube','globe','screen','orbit','cube','steps','orbit','cube','orbit'];
    button.dataset.shape=shapes[slide];
    button.classList.toggle('showcase',slide===0||slide===14);
    stops.forEach((s,n)=>s.classList.toggle('active-stop',n===i));
    syncBeat(i,stops.length);
    const token=generation;const leap=place(jump);
    const arrived=()=>{if(token===generation)playBeatMedia()};
    if(leap)leap.finished.then(arrived,()=>{});else arrived()
  }
  const resize=new ResizeObserver(()=>place());resize.observe(deck);
  new ResizeObserver(schedule).observe(button);
  deck.addEventListener('animationend',()=>place());
  reduced.addEventListener('change',()=>{flight?.cancel();schedule()});
  document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0}else schedule()});
  button.onpointerenter=e=>{if(e.pointerType==='mouse'){waveUntil=performance.now()+900;schedule()}};
  button.onpointerdown=e=>{if(e.button===0){drag=[e.clientX,e.clientY];suppressClick=false;button.setPointerCapture(e.pointerId)}};
  button.onpointermove=e=>{if(drag&&Math.hypot(e.clientX-drag[0],e.clientY-drag[1])>7){suppressClick=true;waveUntil=performance.now()+1800;schedule()}};
  button.onlostpointercapture=()=>drag=null;
  button.onclick=e=>{if(!suppressClick||e.detail===0){if(slide===slides.length-1)go(0);else advance(1)}suppressClick=false};
  return {setSlide(i,last=false){
    slide=i;resize.disconnect();resize.observe(deck);stops=Array.from(deck.querySelectorAll('main [data-step]')).sort((a,b)=>a.dataset.step-b.dataset.step);
    stops.forEach(s=>resize.observe(s));button.title=i===slides.length-1?'Bấm để về trang đầu':'Claude · Bấm để sang ý tiếp theo';button.setAttribute('aria-label',button.title);
    visit(last?stops.length-1:0)
  },select(i){if(Number.isInteger(i)&&i>=0&&i<stops.length&&i!==active)visit(i)},move(dir){const next=active+dir;if(next<0||next>=stops.length)return false;visit(next);return true},reset(){visit(0)}};
})();
