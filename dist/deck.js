const $=id=>document.getElementById(id);
const stage=$('stage'),panel=$('panel');
const hashIndex=()=>Math.max(0,Math.min(slides.length-1,(parseInt(location.hash.slice(1),10)||1)-1));
let pos=hashIndex(),currentBeat=0;
const toolsBySlide={
  3:['film','Quảng cáo','Keep Thinking · 2025 → Super Bowl · 2026','keep-thinking','Khung hình phim Keep Thinking của Anthropic.','Mở phim gốc trên YouTube'],
  5:['pr','Quan hệ công chúng','Chính sách an toàn · RSP','rsp-policy','Trích trang Responsible Scaling Policy của Anthropic.'],
  6:['promo','Kích thích tiêu thụ','Claude for Startups','startup-benefits','Ảnh từ bài công bố mở rộng chương trình Claude Startups.'],
  7:['sales','Bán hàng cá nhân','Anthropic × Accenture · 12/2025','partners','Julie Sweet, CEO Accenture, nói về hợp tác trên Bloomberg The Close.'],
  8:['online','Marketing trực tiếp và trực tuyến','Claude for Work · Webinar','','Scott White và Hannah Moran, hai diễn giả của webinar về Google Workspace.']
};
const panels={
  2:[['Người dùng cá nhân','Một tác vụ thực tế để tự đánh giá.'],['Lập trình viên','Hướng dẫn kỹ thuật để thử ngay.'],['Khách hàng doanh nghiệp','Chi phí, quyền truy cập và lợi ích khi triển khai.']],
  9:[['Kéo','Quảng cáo và PR'],['Dùng thử','Demo và tín dụng API'],['Đẩy','Tư vấn qua đối tác']],
};
const sections=['Nghiên cứu tình huống','Năm công cụ xúc tiến','Khách hàng mục tiêu','Quảng cáo','Hiệu quả quảng cáo','Quan hệ công chúng','Kích thích tiêu thụ','Bán hàng cá nhân','Marketing trực tiếp và trực tuyến','Phối hợp công cụ','Đánh giá','Đo lường','Thảo luận','Tài liệu','Kết thúc'];
// Empty slots reserve space for the model without obscuring the evidence.
function cue(order,extra=''){return '<span aria-hidden="true" class="cue '+extra+'" data-step="'+order+'"></span>'}
const prompts=['','Xúc tiến hỗn hợp là gì?','Ai sẽ dùng Claude?','Vì sao đem Claude lên sóng Super Bowl?','Lượt tải thay đổi thế nào?','Có thể kiểm chứng cam kết an toàn bằng cách nào?','Vì sao khách hàng nên thử ngay?','Ai giúp doanh nghiệp ra quyết định?','Học cách dùng Claude ở đâu?','Các công cụ nối tiếp nhau thế nào?','Kênh nào giữ vai trò chủ đạo?','Nên đo kết quả bằng gì?','Nên ưu tiên hỗ trợ khách hàng ở bước nào?'];
const focusLabels={
 1:mat=>matrices[1][1][mat][0],
 2:i=>['Người dùng cá nhân','Lập trình viên','Khách hàng doanh nghiệp'][i],
 3:i=>['Keep Thinking · 2025','Super Bowl · 2026'][i],
 4:i=>['Kỳ đầu · 112.000 lượt','Kỳ sau · 148.000 lượt','Mức tăng · 32%'][i],
 5:i=>['Chính sách an toàn','Cơ chế giám sát','Lập trường của lãnh đạo'][i],
 6:i=>['Một năm dùng Claude Team','Hai cách nhận tín dụng API','Ưu đãi từ đối tác'][i],
 7:i=>['Đào tạo đội ngũ tư vấn','Tư vấn theo nhu cầu từng công ty'][i],
 8:i=>['Bản tin cho lập trình viên','Buổi hướng dẫn Claude for Work','Claude for Nonprofits'][i],
 9:i=>panels[9][i][0],10:i=>matrices[10][1][i][0],11:i=>matrices[11][1][i][0],
 12:i=>['Đổi nhà cung cấp · 11%','Nâng cấp cùng nhà cung cấp · 66%','Giữ nguyên · 23%'][i]
};
function promptLine(){return '<div class="chat-prompt" aria-label="'+prompts[pos]+'"><code>claude</code><span aria-hidden="true">❯</span><span id="focusLabel"></span></div>'}
function loopTyping(element,message,token){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let count=0,deleting=false;
 function tick(){
   if(token!==generation||!element.isConnected)return;
   if(reduced.matches){element.textContent=message;return}
   count+=deleting?-1:1;
   element.textContent=message.slice(0,count);
   let delay=deleting?24:42;
   if(count===message.length){deleting=true;delay=3800}
   else if(count===0){deleting=false;delay=300}
   setTimeout(tick,delay)
 }
 tick()
}
function image(file,alt){return '<img src="media/'+file+'.webp" alt="'+alt+'">'}
function media(t){
 let visual;
 if(t[0]==='online')visual=['scott','hannah'].map((f,i)=>'<div class="person">'+image(f,['Scott White','Hannah Moran'][i])+'<span>'+['Scott White','Hannah Moran'][i]+'</span></div>').join('');
 else visual=image(t[3],t[4]);
 const clip={film:10,sales:11,pr:25}[t[0]];
 const first=pos===5||pos===6;
 const label=t[0]==='pr'?t[4]+' · <a href="'+sources[25][2]+'" target="_blank" rel="noopener">Daniela tại Stanford ↗</a>':t[0]==='film'?'<a target="_blank" rel="noopener" id="filmLink" href="'+sources[13][2]+'">Xem phim Keep Thinking ↗</a>':clip===undefined?t[4]:'<a target="_blank" rel="noopener" href="'+sources[clip][2]+'">Mở '+(clip===10?'phim quảng cáo':'phỏng vấn Bloomberg')+' trên YouTube ↗</a>';
 return '<figure class="'+t[0]+'"><div class="well" '+(clip===undefined?'':'data-clip="'+clip+'"')+'>'+visual+'</div><figcaption>'+cue(first?0:1)+'<span>'+label+'</span></figcaption></figure>'
}
function evidence(){
 if(pos===8)return '<div class="metrics" data-reveal="2"><div>'+cue(2)+'<strong>Giảm tới 75%</strong><span>Gói Team và Enterprise cho tổ chức phi lợi nhuận đủ điều kiện</span></div></div>';
 if(pos===5)return '<div class="metrics proof"><div data-reveal="1">'+cue(1)+'<strong>PBC</strong><span>Quản trị vì lợi ích công cộng</span></div><div data-reveal="2">'+cue(2)+'<strong>2 giới hạn</strong><span>Cam kết mà CEO công khai bảo vệ vào tháng 2/2026</span></div></div>';
 if(pos===6)return '<div class="metrics proof"><div data-reveal="1">'+cue(1)+'<strong>1.000 USD</strong><span>Tín dụng API ban đầu. Có thể nhận thêm tới 100.000 USD qua quỹ đối tác.</span></div><div data-reveal="2">'+cue(2)+'<strong>45.000 USD</strong><span>Giá trị ưu đãi tối đa từ các đối tác Startup Stack</span></div></div>';
 if(pos===7)return '<div class="metrics"><div>'+cue(0)+'<strong>≈ 30.000</strong><span>Chuyên gia Accenture dự kiến được đào tạo</span></div></div>';
 return ''
}
function stopMedia(){
 stage.querySelectorAll('.well iframe').forEach(frame=>frame.remove());
 const video=stage.querySelector('video');
 if(video){video.pause();video.currentTime=0;video.hidden=true}
 stage.querySelector('[data-play-manually]')?.remove()
}
function playBeatMedia(){
 const box=stage.querySelector('[data-clip]');
 if(box&&currentBeat===(pos===5?2:1)){
   const url=new URL(sources[+box.dataset.clip][2]);
   const frame=document.createElement('iframe');
   frame.title=sources[+box.dataset.clip][0];
   frame.allow='autoplay; encrypted-media; fullscreen';frame.tabIndex=-1;
   frame.src='https://www.youtube-nocookie.com/embed/'+url.searchParams.get('v')+'?autoplay=1&mute=1&start=0&playsinline=1&rel=0';
   box.append(frame)
 }
 const video=stage.querySelector('video');
 if(video&&currentBeat===1){
   video.hidden=false;video.muted=true;video.currentTime=0;
   video.play().catch(()=>{if(!video.isConnected||video.hidden)return;
     const button=document.createElement('button');button.dataset.playManually='';button.textContent='Phát demo';button.onclick=()=>video.play().then(()=>button.remove()).catch(()=>{});video.after(button)})
 }
}
const matrices={
 1:[['Mục tiêu','Công cụ','Vai trò'],[['Thông tin','Quảng cáo · PR','Nhận biết thương hiệu, hiểu cam kết'],['Thuyết phục','Ưu đãi · Bán hàng cá nhân','Dùng thử và được tư vấn'],['Duy trì','Marketing trực tiếp và trực tuyến','Học thêm cách dùng']]],
 10:[['Đánh giá','Quan sát của nhóm','Ý nghĩa'],[['Điểm mạnh','Bản tin và bài học theo nhu cầu','Người dùng có thể tự thử và học thêm'],['Hạn chế','Phim nhấn vào lời hứa không quảng cáo','Người xem khó hình dung cách dùng Claude'],['Thử nghiệm','A · Giới thiệu chung<br>B · Cho thử ngay một việc','So sánh tỷ lệ hoàn thành và quay lại sau 7 ngày']]],
 11:[['Công cụ','Mục tiêu','Chỉ số đề xuất'],[['Quảng cáo','Ghi nhớ thương hiệu','Chênh lệch tỷ lệ nhớ đúng giữa hai nhóm'],['PR','Tăng niềm tin','Điểm tin tưởng trước và sau khi đọc chính sách'],['Ưu đãi','Duy trì sử dụng','Tỷ lệ trả phí sau khi hết tín dụng 30 ngày'],['Bán hàng cá nhân','Ký hợp đồng','Tỷ lệ khách dùng thử ký hợp đồng trong 90 ngày'],['Kênh số','Tự thực hành','Tỷ lệ người dự hoàn thành tác vụ trong 7 ngày']]]
};
function matrix([headers,rows]){
 return '<table class="matrix '+(pos===11?'kpis':'')+'"><thead><tr>'+headers.map(h=>'<th scope="col">'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(([name,tool,goal],i)=>'<tr><th scope="row"><div>'+cue(i)+name+'</div></th><td>'+tool+'</td><td>'+goal+'</td></tr>').join('')+'</tbody></table>'
}
function title(s,kicker){return (kicker?'<div class="eyebrow">'+kicker+'</div>':'')+'<h1>'+s.title+'</h1><p class="lead">'+s.lead+'</p>'}
function cards(rows){
 const pictures=[image('film','Khung hình phim quảng cáo Super Bowl'),image('demo-preview','Khung hình trích từ demo Claude Code của Anthropic')+'<video hidden muted playsinline controls preload="metadata" src="media/claude-code-demo.mp4" aria-label="Demo chính thức Claude Code"></video>',image('partners','Julie Sweet trao đổi về hợp tác Anthropic và Accenture')];
 return '<div class="cards">'+rows.map(([a,b],i)=>'<div class="card" style="--i:'+i+'"><div class="journey-media">'+pictures[i]+'</div><div class="card-heading">'+cue(i)+'<b>'+a+'</b></div><p>'+b+'</p></div>').join('')+'</div>'
}
const terminalLines=[
 ['Góp ý cho tiêu đề “Giới thiệu Claude”.','Thử đặt câu hỏi “Claude giúp gì cho công việc của bạn?”'],
 ['Giải thích cấu trúc dự án này.','Trang trình chiếu nằm trong index.html. deck.js điều khiển các bước.'],
 ['Cần hỏi gì trước khi mua cho cả nhóm?','Ai được xem dữ liệu? Chi phí tăng thế nào khi thêm người dùng?']
];
let generation=0;
function terminal(){
 return '<figure class="terminalbox"><div class="terminalhead"><span>● ● ●</span> Claude Code <small>Phiên mô phỏng</small></div><div class="terminalbody">'+terminalLines.map((row,i)=>'<div class="turn" data-reveal="'+i+'">'+cue(i)+'<div><code>❯ '+row[0]+'</code><p class="reply"></p></div></div>').join('')+'</div><figcaption>Ví dụ hội thoại tự soạn · <a href="'+sources[12][2]+'" target="_blank" rel="noopener">Xem demo gốc</a></figcaption></figure>'
}
function syncBeat(step,total){
 stage.dataset.beat=step;
 if(pos===4)stage.querySelector('.compare-note').textContent=['Ba ngày trước trận đấu','Ngày thi đấu và hai ngày sau đó',''][step];
 stage.querySelectorAll('.track .bar, .survey em, .big').forEach(el=>{
   const row=el.closest('.track,.survey>div,.big');
   el.classList.toggle('animate-value',!!row?.querySelector('.active-stop'))
 });
 const insight=stage.querySelector('.speaker-insight');
 if(pos===9&&insight){
   const [name,detail]=[
    ['Nhu cầu từ người dùng','Sau khi xem phim, ai sẽ chủ động tìm hiểu Claude và đề xuất dùng thử?'],
    ['Tự kiểm chứng','Bản demo cho thấy cách làm. Tín dụng API giúp nhóm thử trên chính sản phẩm của mình.'],
    ['Claude Partner Network','']
   ][step];
   insight.innerHTML='<b>'+name+'</b><span>'+detail+'</span>';
   if(step===2)insight.innerHTML='<b>'+name+'</b><span class="partner-data"><span>03/2026 · Cam kết <strong>100 triệu USD</strong></span><span>03/06/2026 · <strong>Hơn 10.000</strong> chuyên gia có chứng chỉ</span></span>'
 }
 if(pos===8){
   stage.querySelector('.toolcue span:last-child').textContent=['Bản tin và Claude Academy','Claude for Work · Webinar','Claude for Nonprofits'][step];
   const well=stage.querySelector('.online .well');
   if(!well.querySelector('.course'))well.insertAdjacentHTML('beforeend','<div class="course"><small>Claude Academy × GivingTuesday</small><strong>AI Fluency<br>for Nonprofits</strong><span>Khóa học miễn phí</span><b>Viết hồ sơ xin tài trợ</b><b>Đánh giá chương trình</b></div>');
   well.classList.toggle('show-course',step===2);
   stage.querySelector('figcaption span:last-child').textContent=step===2?'Nội dung khóa học dành cho tổ chức phi lợi nhuận.':toolsBySlide[8][4]
 }
 stopMedia();
 currentBeat=step;
 if(pos===3){
   const poster=stage.querySelector('.film img'),link=$('filmLink');
   poster.src='media/'+(step?'film':'keep-thinking')+'.webp';
   poster.alt=step?'Khung hình phim Super Bowl':'Khung hình phim Keep Thinking';
   link.href=sources[step?10:13][2];link.textContent=step?'Xem phim Super Bowl ↗':'Xem phim Keep Thinking ↗'
 }
 const token=++generation;
 const label=$('focusLabel');
 if(label)loopTyping(label,focusLabels[pos](step),token);
 stage.querySelectorAll('[data-reveal]').forEach(el=>{el.style.visibility=+el.dataset.reveal<=step?'visible':'hidden'});
 $('beat').textContent=total>1?'Ý '+(step+1)+' / '+total:'';
 if(pos!==2)return;
 stage.querySelectorAll('.reply').forEach((p,i)=>{
   const line=terminalLines[i][1];
   p.textContent=i<step?line:'';
   if(i===step)loopTyping(p,line,token)
 })
}
function advance(dir){if(!claudeModel.move(dir))go(pos+dir,dir<0)}
function render(last=false){
 const s=slides[pos],tool=toolsBySlide[pos];let body;
 $('chapter').textContent=sections[pos];$('count').textContent=String(pos+1).padStart(2,'0')+' / '+slides.length;$('prev').disabled=pos===0;$('next').disabled=pos===slides.length-1;
 $('deck').className=({0:'rose',3:'dark',4:'rose',5:'green',7:'dark',8:'lilac',10:'green',12:'dark',14:'dark'})[pos]||'';
 $('progress').style.width=(pos+1)/slides.length*100+'%';
 $('refs').innerHTML=(s.refs.length?'Nguồn · ':'')+s.refs.map(i=>'<button data-id="'+i+'">'+sources[i][0]+'</button>').join(' · ');
 if(!pos)body='<div class="hero split"><div>'+title(s,'Anthropic · Claude')+'<small>Phân tích tình huống 2025–2026</small></div><div class="figure" data-step="0" aria-hidden="true"></div></div>';
 else if(pos===2)body='<div class="split audience"><div>'+title(s,'')+'<dl>'+panels[2].map(([k,v])=>'<dt>'+k+'</dt><dd>'+v+'</dd>').join('')+'</dl></div>'+terminal()+'</div>';
 else if(tool)body='<div class="split tool"><div>'+'<div class="toolcue">'+(pos>=5&&pos<=7?'':cue(0))+'<span>'+tool[2]+'</span></div>'+title(s,'')+evidence()+'</div>'+media(tool)+'</div>';
 else if(pos===4)body=title(s,'Lựa chọn của nhóm · Quảng cáo nổi bật nhất về lượt tải')+'<div class="chartgrid chart3d"><div class="result"><div class="compare-note"></div><div class="big" data-reveal="2">+32%'+cue(2)+'</div></div><div><div class="barlabel"><span>05–07/02</span><b>≈ 112.000 lượt</b></div><div class="track oldtrack"><div class="bar old"></div>'+cue(0)+'</div><div class="barlabel" data-reveal="1"><span>08–10/02</span><b>≈ 148.000 lượt</b></div><div class="track" data-reveal="1"><div class="bar"></div>'+cue(1)+'</div></div></div><p class="small" data-reveal="2"><b>(148.000 − 112.000) / 112.000 ≈ 32%.</b> Opus 4.6 ra mắt cùng tuần. Chưa thể tách tác động riêng của quảng cáo.</p>';
 else if(pos===12)body=title(s,'Bài học lựa chọn và phối hợp')+'<div class="survey">'+[['Đổi nhà cung cấp',11],['Nâng cấp, giữ nhà cung cấp',66],['Giữ nguyên mô hình',23]].map(([label,value],i)=>'<div data-reveal="'+i+'">'+cue(i)+'<span>'+label+'</span><i><em style="width:'+value+'%"></em></i><b>'+value+'%</b></div>').join('')+'</div><p class="small" data-reveal="2"><b>Bài học</b> · Xác định điều khiến khách do dự, rồi kết hợp ưu đãi, hướng dẫn hoặc tư vấn để giải quyết đúng vấn đề.</p>';
 else if(pos===13)body='<div class="bibliography"><div class="bibtitle">'+cue(0)+'<h1>'+s.title+'</h1></div><div class="reading-grid">'+sourceGroups.map(([topic,ids],i)=>{
   const [id,claim,slide,context]=keyReadings[i];
   return '<article><small>'+topic+' · '+slide+'</small><button data-source="'+id+'">'+sources[id][0]+'</button><p>'+claim+'</p><p class="source-context">'+context+'</p><button class="more-reading" data-group="'+i+'">Xem nhóm nguồn ('+ids.length+')</button></article>'
 }).join('')+'</div></div>';
 else if(pos===14)body='<div class="farewell">'+cue(0)+'<h1 lang="en">'+s.title+'</h1><p class="lead">'+s.lead+'</p><span class="cursor" aria-hidden="true">▍</span></div>';
 else if(matrices[pos])body=title(s,'')+matrix(matrices[pos]);
 else body=title(s,'')+cards(panels[pos]);
 const takeaway=takeaways[pos];
 if(takeaway)body+='<aside class="speaker-insight"><b>'+takeaway[0]+'</b><span>'+takeaway[1]+'</span></aside>';
 stage.innerHTML='<section class="scene">'+(pos>0&&pos<13?promptLine():'')+body+'</section>';window.scrollTo(0,0);claudeModel.setSlide(pos,last)
}
const keyReadings=[
 [1,'Anthropic giải thích vì sao hãng chọn giữ quảng cáo ngoài các cuộc trò chuyện với Claude.','Slide 4','Đọc cùng phim Super Bowl để thấy cách hãng chuyển một quyết định sản phẩm thành thông điệp quảng cáo.'],
 [2,'Ước tính lượt tải tại Mỹ trong hai kỳ ba ngày. Cơ sở tính mức tăng 32%.','Slide 5','Opus 4.6 cũng ra mắt cùng tuần. Hai kỳ quan sát chưa tách được tác động riêng của quảng cáo.'],
 [15,'Tuyên bố của CEO nêu hai giới hạn sử dụng AI mà Anthropic bảo vệ.','Slide 6','Đọc như lời giải thích lập trường của doanh nghiệp khi phân tích hoạt động PR.'],
 [5,'Điều kiện nhận tín dụng API trực tiếp và khoản bổ sung qua quỹ đầu tư.','Slide 7','Khoản bổ sung do quỹ đối tác cấp. Mức thực nhận phụ thuộc vào điều kiện của từng công ty.'],
 [27,'Hơn 10.000 chuyên gia tư vấn đã nhận chứng chỉ tính đến ngày 03/06/2026.','Slide 8, 10','Phân biệt với kế hoạch đào tạo 30.000 chuyên gia của riêng Accenture. Hai số liệu có phạm vi khác nhau.'],
 [28,'Ưu đãi tối đa 75% đi kèm khóa học miễn phí cho tổ chức phi lợi nhuận đủ điều kiện.','Slide 9','Khóa học do Anthropic và GivingTuesday xây dựng, có ví dụ về viết hồ sơ xin tài trợ.']
];
const takeaways={
 1:['Câu hỏi xuyên suốt','Sau mỗi lần tiếp xúc, khách hàng có lý do gì để đi tiếp?'],
 2:['Tiêu chí mua','Người dùng đánh giá kết quả của một tác vụ. Người mua cho cả tổ chức còn xét quyền truy cập và chi phí mở rộng.'],
 3:['Đo độ ghi nhớ','Người xem có nhớ Claude đã cam kết điều gì trong phim không?'],
 5:['Góc nhìn PR','Cam kết an toàn thuyết phục hơn khi công chúng có thể đọc chính sách và đối chiếu với quyết định của lãnh đạo.'],
 6:['Đo sau ưu đãi','Bao nhiêu startup tiếp tục dùng API trả phí khi đã dùng hết tín dụng?'],
 7:['Tín hiệu mua','Hai bên đã thống nhất được quy trình thử nghiệm và tiêu chí để mở rộng chưa?'],
 8:['Đo hành vi','Bao nhiêu người tự hoàn thành công việc sau khi học? Trong số đó, bao nhiêu người quay lại dùng Claude?'],
 9:['Kéo','Nhu cầu từ người dùng'],
 10:['Câu hỏi thảo luận','Nếu lượt tải tăng nhưng ít người quay lại, nhóm nên mua thêm quảng cáo hay cải thiện bài hướng dẫn đầu tiên?'],
 11:['Hiệu quả tài chính','So sánh lợi nhuận tăng thêm với chi phí xúc tiến. Mỗi hợp đồng chỉ được tính một lần.']
};
const sourceGroups=[
 ['Định vị và đo lường',[0,1,20,29]],['Quảng cáo và lượt tải',[13,21,22,10,2,3,23]],
 ['PR và quản trị',[4,14,15,25]],['Ưu đãi và tài trợ',[5,16,17,24]],
 ['Bán hàng và đối tác',[6,9,11,18,26,27]],['Kênh số và trải nghiệm',[7,8,12,19,28]]
];
function go(i,last=false){if(i<0||i>=slides.length)return;pos=i;history.replaceState(null,'','#'+(i+1));render(last)}
function show(title,html){$('body').innerHTML='<h2>'+title+'</h2>'+html;if(!panel.open)panel.showModal()}
function showSource(i){const [name,desc,url]=sources[i];show(name,'<p>'+desc+'</p>'+(url?'<a href="'+url+'" target="_blank" rel="noopener">Xem tài liệu gốc</a>':''))};
$('refs').onclick=e=>{const b=e.target.closest('[data-id]');if(b)showSource(+b.dataset.id)};
stage.onclick=e=>{const group=e.target.closest('[data-group]');
 if(group){const [label,ids]=sourceGroups[+group.dataset.group];show(label,ids.map(i=>{const [name,desc,url]=sources[i];return '<p><b>'+name+'</b><br>'+desc+(url?' <a href="'+url+'" target="_blank" rel="noopener">Xem tài liệu gốc ↗</a>':'')+'</p>'}).join(''));return}
 const b=e.target.closest('[data-source]');if(b){showSource(+b.dataset.source);return}
 if(e.target.closest('a,button,video'))return;
 const target=e.target.closest('.matrix tbody tr,.card,.turn,.barlabel,.big,figure .well,.metrics>div,.ratio b,.survey>div,.track');
 if(!target)return;
 let anchor=target.querySelector('[data-step]');
 if(target.classList.contains('barlabel'))anchor=target.nextElementSibling?.querySelector('[data-step]');
 if(target.classList.contains('well'))anchor=target.closest('figure').querySelector('[data-step]');
 if(anchor)claudeModel.select(Number(anchor.dataset.step))
};
$('prev').onclick=()=>advance(-1);$('next').onclick=()=>advance(1);
$('count').onclick=()=>show('Mục lục',slides.map((s,i)=>'<button class="jump" data-go="'+i+'">'+String(i+1).padStart(2,'0')+' · '+s.title+'</button>').join(''));
$('body').onclick=e=>{const b=e.target.closest('[data-go]');if(b){panel.close();go(+b.dataset.go)}};
$('notes').onclick=()=>show('Lời thoại · '+(pos+1),slides[pos].beats.map((line,i)=>'<div class="note-beat '+(i===currentBeat?'now':'')+'"><small>'+(i===0?'Khi mở slide':'Bấm → · Ý '+(i+1))+'</small><p>'+line+'</p></div>').join('')+'<a target="_blank" href="loi-thoai.html">Đọc hoặc in toàn bộ kịch bản</a>');
$('close').onclick=()=>panel.close();$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{show('Toàn màn hình','<p>Chọn chế độ toàn màn hình trong trình đơn của trình duyệt.</p>')}};
document.onkeydown=e=>{if(panel.open||e.altKey||e.metaKey||e.ctrlKey)return;const key=e.key.toLowerCase();if(['arrowright','pagedown'].includes(key)||(key===' '&&!e.target.closest('button,a'))){e.preventDefault();if(!e.repeat)advance(1)}else if(['arrowleft','pageup'].includes(key)){e.preventDefault();if(!e.repeat)advance(-1)}else if(key==='r')claudeModel.reset();else if(key==='f')$('full').click();else if(key==='n')$('notes').click()};
let touch;stage.ontouchstart=e=>{touch=e.touches.length===1?e.touches[0]:null};stage.ontouchend=e=>{if(!touch)return;const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.6)advance(dx<0?1:-1);touch=null};
window.onhashchange=()=>{pos=hashIndex();render()};render();
