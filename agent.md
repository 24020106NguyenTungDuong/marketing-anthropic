# Hướng dẫn cho agent dựng website trình chiếu

Đọc [design.md](design.md) trước khi sửa. Giữ nhịp do người thuyết trình điều khiển và một Claude xuyên suốt các trang. Chủ đề, số slide và nội dung có thể thay đổi.

**Lệnh mẫu để dùng cho dự án mới**

> Đọc agent.md và design.md. Tạo bài trình chiếu web tiếng Việt về [chủ đề] cho [người nghe] trong [thời lượng]. Tái sử dụng Claude và bộ chuyển động đính kèm. Đồng bộ từng điểm đáp với lời thoại, hình ảnh, số liệu và nguồn. Kiểm tra trên laptop ngang.

## Chọn cách bắt đầu

Nếu đã có dự án, sửa trực tiếp các tệp liên quan. Không ghi đè mã hiện có bằng bản đính kèm.

| Tệp trong dự án mẫu | Trách nhiệm |
|---|---|
| `dist/index.html` | Khung trang, nút Claude duy nhất, hộp thoại, điều hướng. Nạp content.js, art.js rồi deck.js theo thứ tự. |
| `dist/content.js` | `slides` chứa section, title, lead, refs và beats. `sources` chứa các bộ ba tên, mô tả, URL. Chỉ mục bắt đầu từ 0. |
| `dist/deck.js` | Dựng slide, xử lý phím, câu dẫn, lớp nổi bật, video, nguồn và lời thoại. |
| `dist/art.js` | Cắt sprite, vẽ Canvas, tính điểm đáp, điều khiển cú nhảy và hành động. |
| `dist/deck.css` | Bố cục, màu, cỡ điểm đáp, hiệu ứng từng dạng nội dung. |
| `dist/loi-thoai.html` | Bản đọc và in độc lập. Cập nhật cùng lúc với beats, gồm cả dấu chuyển ý và nguồn. |

Nếu chỉ có hai tệp Markdown, đặt chúng cạnh nhau trong thư mục mới. Chạy đoạn sau tại đó bằng Python 3 để lấy lại ảnh và bộ chuyển động. Đoạn này chỉ tạo hai tài nguyên, không tạo nguyên website.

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
    raise FileExistsError("Đã có tài nguyên đích. Hãy giữ bản hiện có hoặc dùng thư mục mới.")
for path, content in files.items():
    path.write_bytes(content)
```

## Chạy thử Claude độc lập

Lưu khối dưới đây thành `dist/index.html` trong dự án mới. Mở trang và bấm → hai lần, rồi bấm ←. Bản thử này minh họa cách kết nối ba điểm đáp. Nó chưa bao gồm giao diện và dữ liệu của bài thuyết trình đầy đủ.

```html
<!doctype html>
<html lang="vi">
<meta charset="utf-8">
<title>Thử chuyển động Claude</title>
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
 <button id="model" aria-label="Ý tiếp theo"><canvas id="art" aria-hidden="true"></canvas></button>
 <main>
  <p><span data-step="0"></span>Quan sát</p>
  <p><span data-step="1"></span>So sánh</p>
  <p><span data-step="2"></span>Kết luận</p>
 </main>
</div>
<script src="art.js"></script>
<script>
 const slides = Array.from({length: 3}, () => ({}))
 let generation = 0
 function syncBeat(i,total) {
   generation++
   document.title = "Ý " + (i+1) + " / " + total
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

Trong bản thử, `slides` có ba phần tử giả để thử riêng các tư thế. Đổi đối số của `setSlide(0)` thành 2 để thử gõ máy. Khi tích hợp thật, dùng đúng danh sách slide và viết lại các hàm mẫu theo hướng dẫn dưới đây.

## Ghép chuyển động với nội dung

1. Giữ `#model` bên ngoài `main` để nút và canvas tồn tại khi thay nội dung. Đặt `#deck` ở position relative. Chỉ hoạt họa transform của nút bằng Web Animations API. Tránh transition cho left, top, width hoặc height vì sẽ làm điểm đáp trượt.
2. Trong mỗi slide tạo một phần tử giữ chỗ `data-step="0"` cho ý đầu, rồi 1, 2… Mỗi ý có đúng một điểm đáp, một đoạn lời thoại và một nhãn ngắn. Dùng `visibility:hidden` cho phần chưa hiện để giữ kích thước. Không đặt điểm đáp lên chữ hoặc nút phát.
3. Sau khi dựng DOM, gọi `claudeModel.setSlide(pos, last)`. Đặt last bằng true khi lùi từ đầu trang sau về cuối trang trước. `move(dir)` trả về false nếu đã đến biên. Chỉ khi đó mới gọi `go(pos+dir,dir<0)`. Kiểm tra giới hạn trang trước khi đổi DOM.
4. `syncBeat(i,total)` dừng video cũ, tăng generation, cập nhật chỉ số hiện tại, nhãn, lời thoại và các khối có data-reveal ≤ i. Hủy hiệu ứng gõ cũ khi generation thay đổi hoặc phần tử bị gỡ. Chỉ gõ lại phản hồi hiện tại. Đặt câu đã qua ở dạng hoàn chỉnh.
5. Bộ chuyển động tự gắn `.active-stop` trước khi gọi syncBeat. Dùng CSS như `tr:has(.active-stop)` để nhấn đúng hàng. Cho phép bấm vào hàng bằng `claudeModel.select(i)`. Bỏ qua liên kết và nút điều khiển video khi xử lý bấm vào nội dung.
6. Bộ chuyển động gọi `playBeatMedia()` sau khi đáp nếu generation vẫn khớp. Với video cục bộ, đặt muted, playsInline và currentTime = 0 rồi gọi play(). Nếu trình duyệt chặn, hiện nút phát. Với YouTube, tạo iframe khi đáp và gỡ khi rời ý. Giữ ảnh dự phòng cùng liên kết gốc.
7. Phím ←/→ chuyển ý, R về ý đầu trang, N mở lời thoại, F toàn màn hình. Tạm ngưng phím chuyển ý khi đang mở hộp thoại hoặc nhập liệu. Số trang mở mục lục. Dùng hash bắt đầu từ #1 cho liên kết chia sẻ.

## Khi thay chủ đề hoặc thêm slide

Bản mã bên dưới là ảnh chụp mã nguồn của bài 15 slide. Các chỉ mục trong mã bắt đầu từ 0. Khi đổi thứ tự, kiểm tra cả `toolsBySlide`, `panels`, `sections`, `prompts`, `focusLabels`, `matrices`, `takeaways`, `keyReadings`, các nhánh theo pos và mã chọn video trong deck.js.

Trong art.js, tìm `typing` (2, 8), `pointing`, `gaze` (4), `waving` (14), `shapes` và `showcase`. Với bài mới, nên cho từng slide khai báo hành động theo ý, chẳng hạn `actions: ['idle','type','point']`. Đọc `slides[slide]?.actions?.[active]` trong paint và thay các điều kiện theo số trang bằng tên hành động. Vẫn ưu tiên trạng thái đang bay. Dùng `slides.length-1` cho trang cuối. Không thêm vòng tròn sau nhân vật.

Tách ví dụ mô phỏng khỏi hoạt động thực tế. Mỗi con số có đơn vị, phạm vi, kỳ đo và nguồn ngay tại trang. Tính tỷ lệ từ dữ liệu thật, tránh giữ chiều rộng 75,68% của bộ số cũ. Khi đổi nội dung, thay cả các liên kết cũ và lời thoại bản in. Không sao chép cấu hình triển khai hay thông tin tài khoản sang dự án mới.

## Kiểm tra trước khi bàn giao

- Thử 1280 × 640, 1280 × 720, 1366 × 768, 1440 × 900, 1536 × 864 và 1920 × 1080. Kiểm tra từng ý khi chuyển cả hai chiều. Không cuộn để thấy nguồn hoặc nút.
- So sánh số điểm đáp với độ dài beats. Kiểm tra dãy 0…n−1, chỉ có một active-stop, không hiện kết quả sớm. Kiểm tra lại sau khi đổi kích thước và bật toàn màn hình.
- Bấm liên tiếp → → ← giữa cú nhảy. Claude phải đến đúng ý cuối, không phát nhầm phim hay gõ đè câu cũ. Thử lại khi bật giảm chuyển động.
- Kiểm tra đường dẫn ảnh, video, liên kết nguồn và từng đoạn lời thoại. Mở bản in và đối chiếu thứ tự với mục lục.
- Khi sửa chuyển động hoặc ảnh gốc trong dự án mẫu, cập nhật cả hai khối nhúng và đối chiếu từng byte sau khi trích.

## Bộ chuyển động gốc

<details>
<summary>dist/art.js · Canvas 2D và Web Animations API</summary>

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
    stops.forEach(s=>resize.observe(s));button.title=i===slides.length-1?'Bấm để về trang đầu':'Claude · Bấm để sang ý tiếp theo';button.setAttribute('aria-label',button.title);
    visit(last?stops.length-1:0)
  },select(i){if(Number.isInteger(i)&&i>=0&&i<stops.length&&i!==active)visit(i)},move(dir){const next=active+dir;if(next<0||next>=stops.length)return false;visit(next);return true},reset(){visit(0)}};
})();
```

</details>
