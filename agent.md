# Agent guide to building a web presentation

Read [design.md](design.md) before editing. Let the presenter control the pace and keep one Claude character throughout the deck. The topic, slide count, and content can change.

**Sample prompt for a new project**

> Read agent.md and design.md. Create a Vietnamese web presentation about [topic] for [audience] lasting [duration]. Reuse the included Claude sprite and animation code. Match each landing spot to the speaker notes, visuals, figures, and sources. Test on a laptop in landscape orientation.

## Getting started

For an existing project, edit the relevant files directly. Preserve the existing code when working with the embedded examples.

| Project file | Responsibility |
|---|---|
| `dist/index.html` | Defines the page structure, single Claude button, dialogs, and navigation. Loads `content.js`, `art.js`, and `deck.js` in that order. |
| `dist/content.js` | Each entry in `slides` contains `section`, `title`, `lead`, `refs`, and `beats`. Each entry in `sources` contains a name, description, and URL. Indices start at zero. |
| `dist/deck.js` | Renders slides and handles keyboard input, prompts, highlights, videos, sources, and speaker notes. |
| `dist/art.js` | Crops the sprite, draws on the canvas, calculates landing spots, and controls jumps and gestures. |
| `dist/deck.css` | Defines layouts, colors, landing spot sizes, and effects for each content type. |
| `dist/loi-thoai.html` | Provides a standalone script for reading and printing. Update it alongside `beats`, including transition cues and sources. |

If you have only `agent.md` and `design.md`, put them together in a new directory. Run the following Python 3 script there to extract the sprite and animation code. It creates only these two assets. The embedded JavaScript uses English button labels for the demo.

```python
from pathlib import Path
from base64 import b64decode

def block(file, language):
    marker = chr(96) * 3
    return Path(file).read_text(encoding="utf-8").split(marker + language + "\n", 1)[1].split("\n" + marker, 1)[0]

media = Path("dist/media")
media.mkdir(parents=True, exist_ok=True)
files = {
    media / "claude-pixel.png": b64decode(block("design.md", "base64"), validate=True),
    Path("dist/art.js"): (block("agent.md", "javascript") + "\n").encode(),
}
if any(path.exists() for path in files):
    raise FileExistsError("A target file already exists. Keep the existing files or use a new directory.")
for path, content in files.items():
    path.write_bytes(content)
```

## Test Claude on its own

Save the following example as `dist/index.html` in the new project. Open the page, press → twice, then press ←. This demo connects three landing spots. It omits the full presentation interface and data.

```html
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<title>Claude motion demo</title>
<style>
 body{margin:0;font:clamp(20px,3vw,48px) system-ui;background:#f7f3e9;color:#25251f}
 #deck{position:relative;min-height:100vh;display:grid;align-items:center}
 main{display:flex;justify-content:space-evenly}
 p{display:grid;justify-items:center}
 p:nth-child(2){transform:translateY(-12vh)}
 [data-step]{width:9vw;height:8vw}
 p:has(.active-stop){color:#a54832;font-weight:bold}
 #model{position:absolute;z-index:3;padding:0;border:0;background:transparent;cursor:pointer;touch-action:none}
 canvas{width:100%;height:100%;display:block;image-rendering:pixelated}
</style>
<div id="deck">
 <button id="model" aria-label="Next beat"><canvas id="art" aria-hidden="true"></canvas></button>
 <main>
  <p><span data-step="0"></span>Observe</p>
  <p><span data-step="1"></span>Compare</p>
  <p><span data-step="2"></span>Conclude</p>
 </main>
</div>
<script src="art.js"></script>
<script>
 const slides = Array.from({length: 3}, () => ({}))
 let generation = 0
 function syncBeat(i,total) {
   generation++
   document.title = "Beat " + (i+1) + " / " + total
 }
 function playBeatMedia() {}
 function go() { claudeModel.reset() }
 function advance(dir) { claudeModel.move(dir) }
 document.addEventListener("keydown", e => {
   if (e.repeat) return
   if (e.key === "ArrowRight") advance(1)
   if (e.key === "ArrowLeft") advance(-1)
 })
 claudeModel.setSlide(0)
</script>
</html>
```

The demo uses three placeholder entries in `slides` to test individual poses. Change `setSlide(0)` to `setSlide(2)` to test the typing pose. For the full presentation, use the actual slide list and implement the example functions as described below.

## Connecting animation to slide content

1. Keep `#model` outside `main` so the button and canvas survive content changes. Set `position: relative` on `#deck`. Use the Web Animations API to animate only the button’s `transform`. Transitions on `left`, `top`, `width`, or `height` can cause landing spots to drift.
2. Create a placeholder with `data-step="0"` for the first point on each slide, then number the rest sequentially. Each point, or beat, has exactly one landing spot, one speaker note, and one short label. Use `visibility: hidden` to reserve space for unrevealed content. Keep landing spots clear of text and play buttons.
3. After building the DOM, call `claudeModel.setSlide(pos, last)`. Set `last` to `true` when moving back from the first beat of one slide to the last beat of the previous slide. Only call `go(pos+dir,dir<0)` when `move(dir)` returns `false` at a slide boundary. Check the slide index before changing the DOM.
4. In `syncBeat(i,total)`, stop the previous video, increment `generation`, and update the current index, label, notes, and blocks with `data-reveal ≤ i`. Cancel the old typing effect when `generation` changes or the element is removed. Replay typing only for the current response. Show earlier responses in full.
5. The animation code adds `.active-stop` before calling `syncBeat`. Use a selector such as `tr:has(.active-stop)` to highlight the current row. Handle row clicks with `claudeModel.select(i)`. Ignore clicks on links and video controls when handling content clicks.
6. After landing, the animation code calls `playBeatMedia()` if `generation` still matches. For local videos, set `muted` and `playsInline` to `true`, set `currentTime = 0`, and call `play()`. Show a play button if the browser blocks playback. For YouTube, create the iframe on landing and remove it when leaving the beat. Keep a fallback image and a link to the original video.
7. Use ← and → to move between beats, R to return to the first beat on the slide, N to open speaker notes, and F to toggle full screen. Suspend beat navigation while a dialog is open or the user is typing. Clicking the slide number opens the table of contents. Use URL fragments starting at `#1` for shareable links.

## Changing the topic or adding slides

The embedded code is based on the 15-slide presentation and uses zero-based indices. When reordering slides, review `toolsBySlide`, `panels`, `sections`, `prompts`, `focusLabels`, `matrices`, `takeaways`, `keyReadings`, branches that depend on `pos`, and video selection in `deck.js`.

In `art.js`, check `typing` (2 and 8), `pointing`, `gaze` (4), `waving` (14), `shapes`, and `showcase`. For new decks, consider declaring an action for each beat on the slide, such as `actions: ['idle','type','point']`. Read `slides[slide]?.actions?.[active]` in `paint` and replace slide-index conditions with action names. Give flight priority over other actions. Use `slides.length - 1` for the final slide. Keep the area behind Claude free of circles.

Clearly distinguish simulations from real activities. Show each figure’s unit, scope, measurement period, and source on the slide. Calculate proportions from the actual data and replace the old dataset’s 75.68% bar width. Update links and printable notes whenever the content changes. Leave deployment settings and account information out of new projects.

## Checks before handoff

- Test at 1280 × 640, 1280 × 720, 1366 × 768, 1440 × 900, 1536 × 864, and 1920 × 1080. Visit every beat in both directions. Sources and controls should be visible without scrolling.
- Check that the landing spot count matches `beats.length`, indices run from 0 through n−1, exactly one spot has `.active-stop`, and results appear only when due. Repeat after resizing and entering full screen.
- Press → → ← rapidly during a jump. Claude should reach the final selected beat without playing the wrong video or typing over earlier text. Repeat with reduced motion enabled.
- Check image and video paths, source links, and every speaker note. Open the printable script and compare its order with the table of contents.
- When changing the sprite or animation in the template, update both embedded assets. Extract them and compare the bytes with the intended versions, accounting for the demo’s English button labels.

## Claude animation code

<details>
<summary>dist/art.js · Canvas 2D and Web Animations API</summary>

```javascript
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
    stops.forEach(s=>resize.observe(s));button.title=i===slides.length-1?'Click to return to the first slide':'Claude · Click to advance to the next beat';button.setAttribute('aria-label',button.title);
    visit(last?stops.length-1:0)
  },select(i){if(Number.isInteger(i)&&i>=0&&i<stops.length&&i!==active)visit(i)},move(dir){const next=active+dir;if(next<0||next>=stops.length)return false;visit(next);return true},reset(){visit(0)}};
})();
```

</details>
