const $=id=>document.getElementById(id);
const stage=$('stage'),panel=$('panel');
const hashIndex=()=>Math.max(0,Math.min(slides.length-1,(parseInt(location.hash.slice(1),10)||1)-1));
let pos=hashIndex(),currentBeat=0;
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
let generation=0;
const spot=i=>`<span data-step="${i}" aria-hidden="true"></span>`;
const row=(i,label,text='',due=i)=>`<div class="row" data-reveal="${due}">${spot(i)}<div><b>${label}</b>${text?`<p>${text}</p>`:''}</div></div>`;
const split=(left,right)=>`<div class="split"><div>${left}</div><div>${right}</div></div>`;
const caption=(file,text)=>`<button class="photo" data-photo="${file}"><img src="media/${file}" alt="${text}"><small>${text} ↗</small></button>`;
const videoUrl=sources.V1[2][0];
const movie=()=>`<figure class="film"><div class="screen" id="movie"><img src="media/film.webp" alt="Cảnh tập thể dục ngoài trời"><button id="playFilm" aria-label="Phát phim với phụ đề tiếng Việt">▶</button></div><div id="filmCue" lang="vi"></div><button id="exitFilm" aria-label="Trở lại bài trình chiếu">×</button></figure>`;
const grid=(rows)=>`<div class="matrix">${rows.map(([label,text,n],i)=>`<div data-select="${n}" data-reveal="${n}">${rows.findIndex(r=>r[2]===n)===i?spot(n):'<span></span>'}<b>${label}</b><span>${text}</span></div>`).join('')}</div>`;
const terminal=(lines,start=0)=>`<div class="terminal"><small>Hội thoại giả định</small>${lines.map(([who,words],i)=>`<div class="turn" data-reveal="${i+start}">${spot(i+start)}<div><b>${who}</b><p><span class="ghost">${words}</span><span class="reply" data-text="${words}"></span></p></div></div>`).join('')}</div>`;
const groups=[
 ['Bài giảng','T1 T2','3, 4, 8, 12, 14','Chương 9 và năm quyết định quảng cáo.'],
 ['Phim và cam kết','V1 A1 A2 A3','1, 4, 7, 15','Câu chuyện đôi lót giày và phản hồi của báo chí.'],
 ['Khảo sát và lượt tải','A4 A5 A6','5, 6, 13, 19','Ipsos đo ghi nhớ. Appfigures ước tính lượt tải.'],
 ['Ưu đãi nghiên cứu','A7','8, 15, 16','Giá, giới hạn và điều khoản gia hạn.'],
 ['Khách hàng tổ chức','A8 A9 A12 A13 A14 V2','9, 10, 17, 18','Tư vấn riêng và trường hợp Money Forward.'],
 ['Website và email','A10 A11','11, 12, 16','Hội thảo và bản tin cho lập trình viên.'],
 ['Giải thưởng và quản trị','A15 A16','13, 16','Cannes Lions 2026 và cơ cấu công ty lợi ích công cộng.']
];
const num=x=>x.toLocaleString('vi-VN');
function plot(g){
 const data=charts[g],max=Math.max(...data.map(d=>d.value));
 const diff=g?data[1].value-data[0].value:data[0].value-data[3].value;
 const bars=data.map((d,i)=>{
   const n=i;
   const label=g?d.start.slice(8)+'–'+d.end.slice(8)+'/02':d.label;
   const marker=spot(n);
   return `<div class="barrow" data-select="${n}" data-reveal="${n}"><div class="barhead"><b>${label}</b><strong>${num(d.value)}${g?' lượt':'%'}</strong></div><div class="track"><div style="width:${100*d.value/max}%">${marker}</div></div></div>`
 }).join('');
 return split(`<div class="bars">${bars}</div>`,`<div class="result" data-reveal="${data.length}">${spot(data.length)}<div class="number">${g?'+'+Math.round(100*diff/data[0].value)+'%':diff}</div><b>${g?'Tăng khoảng '+num(diff)+' lượt tải':'điểm phần trăm giữa Gemini và Claude'}</b><p>${g?'Opus 4.6 ra mắt ngày 05/02. Chưa thể tách riêng tác động của quảng cáo.':'Người xem có nhớ đúng lời hứa của Claude không?'}</p></div>`)
}
function body(){
 switch(pos){
 case 0:return split(`<div class="intro"><h1 id="openingTitle">Bạn nhớ gì sau đoạn phim?</h1><div data-reveal="1">${row(1,'Bạn nhớ nhất chi tiết nào?','Thương hiệu trong phim hứa điều gì?')}</div><div data-reveal="2">${row(2,'Anthropic và trợ lý AI Claude')}</div></div>`,`<div class="cover">${spot(0)}<div data-reveal="1">${movie()}</div></div>`);
 case 1:return split('<h1>Bạn có rủ nhóm đồ án dùng Claude?</h1><p class="lead">Bạn vừa sửa được lỗi trong bài lập trình nhờ Claude. Cả nhóm cũng muốn thử.</p>',terminal([['Sinh viên','Vì sao bài của mình vẫn sai một bộ kiểm thử?'],['Nhóm nghiên cứu','Nếu cả nhóm cùng dùng thì ai trả tiền?'],['Nhà trường','Ai quản lý tài khoản cho từng khoa?']]));
 case 2:return grid([['Quan hệ công chúng (PR)','Giải thích cam kết, xây dựng niềm tin.',0],['Marketing trực tiếp và trực tuyến','Tiếp cận người quan tâm và nhận phản hồi.',0],['Kích thích tiêu thụ','Cho khách hàng lý do hành động sớm.',0],['Quảng cáo','Đưa lời hứa đến đông người.',1],['Bán hàng cá nhân','Giải đáp yêu cầu riêng của người mua.',1]])+row(2,'Truyền thông marketing tích hợp (IMC)','Dù xem phim hay đọc bài viết, người dùng vẫn nhận được cùng một thông điệp.');
 case 3:return split(row(0,'Mục tiêu','Người xem nhớ điểm khác biệt của Claude.')+row(1,'Ngân sách','Tiếp cận nhiều người hay nhắc lại nhiều lần?')+row(2,'Thông điệp và phương tiện','Ai chi phối lời khuyên của AI? Phim xuất hiện tại Super Bowl và trên YouTube.')+row(3,'Đo lường','Người xem nhớ gì? Doanh số và lợi nhuận thay đổi ra sao?'),movie());
 case 4:case 5:return plot(pos-4);
 case 6:return split(row(0,'Cam kết của Anthropic','Không đặt liên kết tài trợ cạnh cuộc trò chuyện. Nhà quảng cáo không chi phối câu trả lời.')+row(1,'Truyền thông doanh nghiệp','Người dùng và báo chí có căn cứ để kiểm chứng.')+row(2,'Người xem có thể hiểu nhầm điều gì?','Phim châm biếm có thể khiến người xem hiểu sai cách đối thủ đặt quảng cáo.'),caption('cam-ket.webp','Minh họa của Anthropic cho bài công bố ngày 04/02/2026'));
 case 7:return split(row(0,'Mục tiêu dự kiến','Khuyến khích các phòng nghiên cứu nộp đơn sớm.')+row(1,'Hình thức','Ưu đãi phí tài khoản Standard cho nhóm đủ điều kiện.')+row(2,'Giới hạn ban đầu','10.000 nhà khoa học qua xác minh. Chương trình có thể đóng sớm.')+row(3,'Đo lường đề xuất','Tỷ lệ nộp đơn trong 14 ngày từ khi nhận lời mời.'),`<div class="offer"><div class="number">0 USD</div><b>mỗi tháng cho một tài khoản Standard</b><p data-reveal="2">Được hưởng giá trong 12 tháng</p><button class="doc" data-photo="dieu-khoan.png">Xem điều khoản ngày 27/08/2026 ↗</button></div>`);
 case 8:return split('<h1>Giảng viên chuyển khoa, ai đổi quyền truy cập?</h1>'+row(0,'Bán hàng cá nhân','Trường dự định mua 600 tài khoản và muốn dùng thử ở một khoa.')+'<button class="doc" data-photo="tu-van.png">Trang liên hệ của Claude ↗</button>',terminal([['Trường','Giảng viên chuyển khoa thì ai đổi quyền truy cập?'],['Nhân viên','Từng khoa hay phòng công nghệ cấp tài khoản?'],['Trường','Trường cấp tài khoản, khoa quyết định quyền vào nhóm.'],['Nhân viên','Mời cả hai bên thử với một tài khoản mẫu trước khi báo giá.']],1));
 case 9:return split(row(0,'Đồng nghiệp chia sẻ','Một nhóm nhỏ thử Claude Code để rà soát mã.')+row(1,'Hơn 200 kỹ sư khác xin dùng','Họ đã xem đồng nghiệp chia sẻ kết quả trên kênh nội bộ.')+row(2,'Tháng 7 triển khai rộng','Tháng 8 mới tập huấn cùng Anthropic.')+row(3,'Truyền miệng trong tổ chức','Người dùng có thể ảnh hưởng tới quyết định mua.'),`<figure><div class="screen"><img src="media/demo-preview.webp" alt="Minh họa cách dùng Claude Code"><video muted playsinline controls hidden src="media/claude-code-demo.mp4"></video></div><figcaption>Minh họa Claude Code · <button data-photo="ky-su.png">Xem bài gốc ↗</button></figcaption></figure>`);
 case 10:return split(row(0,'Marketing trực tuyến','Khách truy cập trang hội thảo và điền biểu mẫu để xem bản ghi.')+row(1,'Marketing trực tiếp','Lập trình viên đăng ký nhận bản tin hằng tháng qua email.')+row(2,'Vì sao email thuộc cả hai nhóm?','Email được gửi qua Internet đến từng người đã đăng ký. Hãng có thể theo dõi phản hồi của họ.'),'<div class="swap">'+caption('hoi-thao.png','Hội thảo về triển khai Claude')+caption('ban-tin.png','Bản tin dành cho lập trình viên')+'</div>');
 case 11:return split(`<div class="mail"><small>Hai tiêu đề cho cùng một lời mời</small>${row(0,'A','Mời trường trao đổi về Claude')}<p><b>B</b> Giảng viên chuyển khoa, ai đổi quyền truy cập Claude?</p></div>`,row(1,'Đối tượng và mục tiêu','Mời cán bộ công nghệ đã đồng ý nhận thư đặt lịch tư vấn cho trường.')+row(2,'Thử nghiệm','Chia ngẫu nhiên theo trường. Chỉ thay tiêu đề.')+row(3,'Đánh giá','Đo tỷ lệ đặt lịch trong 14 ngày, rồi theo dõi số trường tham dự và ký hợp đồng.')+'<button class="doc" data-photo="quy-trinh.png">Bốn bước trong bài giảng ↗</button>');
 case 12:return split(row(0,'Tiêu chí','Mục tiêu rõ và có kết quả công bố bên ngoài.')+row(1,'Thị trường','Hạng 41 lên hạng 7 trên App Store Mỹ. Lượt tải Mỹ tăng khoảng 32%.')+row(2,'Ngành công nhận','Film Grand Prix tại Cannes Lions 2026.')+row(3,'Giới hạn','Tỷ lệ nhớ có gợi ý chỉ 11%. Chưa có số liệu lợi nhuận.'),`<div class="result" data-select="1" data-reveal="1"><div class="number">41 → 7</div><b>hạng của Claude trên App Store Mỹ</b><p>TechCrunch, 13/02/2026. Opus 4.6 ra mắt cùng tuần.</p></div>`);
 case 13:return grid([['Quảng cáo','Làm người xem nhớ lời hứa.',0],['Quan hệ công chúng','Làm công chúng tin lời hứa.',0],['Marketing trực tiếp và trực tuyến','Nhận phản hồi, đặt lịch.',1],['Kích thích tiêu thụ','Tạo lý do dùng thử sớm.',1],['Bán hàng cá nhân','Giải đáp yêu cầu riêng để đi đến hợp đồng.',2]])+row(3,'Kéo và đẩy','Quảng cáo và PR kéo người dùng tìm đến. Bán hàng cá nhân đẩy tổ chức đến quyết định.');
 case 14:return row(0,'Thư mời và buổi gặp','Nếu thư mời nói về quyền truy cập mà buổi tư vấn chỉ bàn về giá, bạn sẽ nghĩ sao?')+split(`<div data-reveal="1">${row(1,'Quảng cáo và PR','Phim đặt vấn đề. Bài công bố giải thích cam kết về lời khuyên của Claude.')}</div>`,`<div data-reveal="2">${row(2,'Ưu đãi và email','Thư xác nhận nhắc lại giá. Hết 12 tháng, gói tự gia hạn theo giá lúc đó nếu không hủy.')}</div>`);
 case 15:return split(row(0,'Sản phẩm','Công cụ AI cần thử, tích hợp, quản lý tài khoản. Hợp với ưu đãi dùng thử, hội thảo kỹ thuật và tư vấn riêng.')+row(1,'Khách hàng','Cá nhân xem và thử. Nhóm nghiên cứu cần ưu đãi. Trường và doanh nghiệp cần tư vấn.')+row(2,'Định vị','Không quảng cáo trong cuộc trò chuyện. Quảng cáo và PR cùng giải thích lời hứa ấy.'),caption('cam-ket.webp','Cam kết của Anthropic ngày 04/02/2026'));
 case 16:return row(0,'Bạn ưu tiên mục tiêu nào?','Mười trường hỏi về quyền truy cập. Một trường sắp quyết định mua 600 tài khoản.')+split(row(1,'A. Hướng dẫn chung','Tổ chức một buổi trực tuyến cho cả mười trường.',0),row(2,'B. Tư vấn riêng','Cùng trường sắp mua 600 tài khoản lên kế hoạch dùng thử.',0))+row(3,'So sánh thế nào?','Mười trường tham dự hay một trường đồng ý thử?');
 case 17:return split('<small>Làm tốt</small>'+row(0,'Lời hứa nhất quán','Phim và bài công bố cùng một cam kết. Điều khoản nêu rõ giá và gia hạn.')+row(1,'Tận dụng truyền miệng','Người dùng nội bộ giới thiệu trước khi đội bán hàng vào.'),'<small>Chưa tốt</small>'+row(2,'Ghi nhớ còn thấp','Tỷ lệ nhớ có gợi ý chỉ 11%.')+row(3,'Lời hứa dễ bị chất vấn','Đối thủ phản hồi. Chưa tách được tác động của từng công cụ.'));
 case 18:return grid([['Bán hàng cá nhân','Tỷ lệ ký hợp đồng sau tư vấn.',0],['Trực tiếp và trực tuyến','Tỷ lệ đặt hẹn và tham dự.',0],['Quảng cáo','Tỷ lệ nhớ đúng thương hiệu và lời hứa.',1],['Quan hệ công chúng','Tỷ lệ hiểu đúng cam kết trước và sau truyền thông.',1],['Kích thích tiêu thụ','Tỷ lệ nộp đơn trong 14 ngày từ khi nhận lời mời.',1]])+split(row(2,'Thử hai bản phim','Chỉ thay thời điểm tên Claude xuất hiện.'),row(3,'Đo lợi nhuận tăng thêm','So với nhóm đối chứng và trừ chi phí.'));
 case 19:return row(0,'Kết luận','Quảng cáo thu hút chú ý. PR tạo niềm tin. Ưu đãi và nội dung trực tuyến giúp dùng thử. Bán hàng cá nhân chốt hợp đồng.')+row(1,'1. Chọn công cụ theo trở ngại của người mua','Chưa biết thì quảng cáo. Chưa tin thì PR. Còn băn khoăn riêng thì tư vấn.')+row(2,'2. Phối hợp bằng một lời hứa nhất quán','Công cụ càng nhiều, lời hứa càng phải giống nhau.')+row(3,'3. Đo theo đúng mục tiêu','Số người nhớ, lượt tải và hợp đồng là ba câu hỏi khác nhau.');
 case 20:return split('<h1>Tối nay, bạn sẽ kể gì với nhóm đồ án?</h1>'+row(0,'“Có một quảng cáo về đôi lót giày buồn cười lắm.”')+row(1,'Hay bạn sẽ kể mình đã thử Claude ra sao?','Khi bạn bè tự kiểm chứng được điều bạn kể, họ có thêm lý do để tin Claude.'),`<div class="bye">${spot(2)}<h2 data-reveal="2">Cảm ơn cô và các bạn!</h2></div>`);
 case 21:return `<div class="library">${groups.map(([name,ids,pages,desc],i)=>`<button data-group="${i}"><small>Trang ${pages}</small><b>${name}</b><p>${desc}</p><u>Xem nguồn ↗</u></button>`).join('')}</div>`;
 case 22:return row(0,'33% − 11% = 22 điểm phần trăm','Chênh lệch giữa Gemini và Claude trong khảo sát của Ipsos về tỷ lệ nhớ quảng cáo khi có gợi ý sau Super Bowl LX.')+row(1,'(148.000 − 112.000) / 112.000 ≈ 32%','Lượt tải Claude trên iOS và Android tại Mỹ từ 08–10/02 so với 05–07/02/2026, theo ước tính của Appfigures.')+row(2,'Hai con số trả lời hai câu hỏi khác nhau','Khảo sát đo mức độ ghi nhớ. Lượt tải cho thấy hành vi thay đổi, nhưng chưa xác định được nguyên nhân.');
 }
}
const headings=[
 null,null,['Năm nhóm công cụ xúc tiến','Cùng một website có thể phục vụ nhiều mục tiêu.'],
 ['Vì sao chọn Super Bowl?','Phân tích chiến dịch tại Mỹ tháng 2/2026 theo năm quyết định quảng cáo.'],
 ['Bao nhiêu người nhớ đã xem quảng cáo Claude?','Ipsos · Tỷ lệ nhớ quảng cáo khi có gợi ý tên thương hiệu, ngày 09/02/2026 sau Super Bowl LX.'],
 ['Lượt tải thay đổi thế nào?','Appfigures · Lượt tải Claude ước tính trên iOS và Android tại Mỹ, tháng 2/2026. Super Bowl diễn ra ngày 08/02.'],
 ['Quảng cáo cho Claude hay trong Claude?',''],
 ['Giá 0 đô, vì sao cần đăng ký sớm?','Claude Team dành cho các nhóm nghiên cứu đủ điều kiện.'],
 null,['Vì sao các kỹ sư muốn thử Claude Code?','Theo nghiên cứu tình huống Money Forward do Anthropic công bố.'],
 ['Đọc trang web hay đăng ký nhận thư?',''],
 ['Bạn sẽ mở thư nào?','Thử nghiệm do nhóm đề xuất cho người phụ trách công nghệ của trường.'],
 ['Quảng cáo là công cụ thành công nhất','Chọn theo hai tiêu chí: mục tiêu rõ và kết quả được công bố bên ngoài.'],
 ['Vai trò và mục tiêu của từng công cụ','Sắp theo hành trình của người mua. Kéo người dùng đến, đẩy tổ chức đi tiếp.'],
 ['Lời hứa có nhất quán không?','Truyền thông marketing tích hợp (IMC) qua những lần tiếp xúc với cùng một nhóm khách hàng.'],
 ['Công cụ nào phù hợp?','Đối chiếu với sản phẩm, khách hàng mục tiêu và định vị thương hiệu.'],
 ['Hướng dẫn chung hay tư vấn riêng?','Tình huống giả định · Đội bán hàng chỉ đủ thời gian thực hiện một phương án.'],
 ['Anthropic phối hợp tốt và chưa tốt ở đâu?','Đánh giá của nhóm dựa trên nguồn công khai.'],
 ['Mười trường tham dự hay một trường dùng thử?','Chỉ số nhóm đề xuất cho từng mục tiêu.'],
 ['Kết luận và bài học','Cách chọn và phối hợp công cụ xúc tiến hỗn hợp.'],
 null,['Tài liệu tham khảo',''],['Cách đọc số liệu','']
];
function showFilmContext(){
 $('filmCue').textContent='Quảng cáo của Claude tại Super Bowl 2026';
}
function stopMedia(){
 stage.querySelector('iframe')?.remove();
 const box=$('movie')?.parentElement;
 if(box){
   box.classList.remove('playing');
   $('filmCue').textContent='';
   $('audioStart')?.remove();
 }
 const v=stage.querySelector('video');
 if(v){v.pause();v.currentTime=0;v.hidden=true}
}
let playerStarted=false;
function film(){
 if(!navigator.onLine)return transcript();
 if(stage.querySelector('iframe'))return;
 playerStarted=false;
 const frame=document.createElement('iframe');
 frame.title='Phim quảng cáo tại Super Bowl có phụ đề tiếng Việt';
 frame.allow='autoplay; encrypted-media';
 frame.src=videoUrl+'?autoplay=1&muted=0&playsinline=1&dnt=1&title=0&byline=0&portrait=0&fullscreen=0&pip=0';
 frame.onload=()=>subscribeFilm(frame.contentWindow);
 $('filmCue').textContent='';
 $('movie').append(frame);
 $('movie').parentElement.classList.add('playing');

 $('exitFilm').focus({preventScroll:true,focusVisible:false});
}
function transcript(){
 const player=$('movie').querySelector('iframe');
 player?.contentWindow.postMessage({method:'pause'},'https://player.vimeo.com');
 const lines=filmCues.map(([start,end,who,line])=>
  `<p><small>00:${String(Math.floor(start)).padStart(2,'0')} · ${who}</small><br>${line}</p>`).join('');
 show('Lời thoại phim · Bản dịch tiếng Việt',lines);
}
function subtitle(time){
 const line=filmCues.find(([start,end])=>time>=start&&time<end);
 const text=line?line[3]:'';
 if($('filmCue').textContent!==text)$('filmCue').textContent=text;
}
function startWithSound(target){
 for(const [method,value] of [['setVolume',1],['setMuted',false],['play']]){
  target.postMessage({method,value},'https://player.vimeo.com');
 }
}
function offerSound(){
 if($('audioStart')||!$('movie')?.querySelector('iframe'))return;
 const b=document.createElement('button');
 b.id='audioStart';b.textContent='Phát có tiếng';
 b.onclick=()=>startWithSound($('movie').querySelector('iframe').contentWindow);
 $('movie').append(b);
}
function subscribeFilm(target){
 for(const value of ['timeupdate','ended','playing'])target?.postMessage({method:'addEventListener',value},'https://player.vimeo.com');
}
window.addEventListener('message',e=>{
 if(e.origin!=='https://player.vimeo.com'||e.source!==$('movie')?.querySelector('iframe')?.contentWindow)return;
 let msg;
 try{msg=typeof e.data==='string'?JSON.parse(e.data):e.data}catch{return}
 if(msg?.method==='getPaused')e.source.postMessage({method:msg.value?'play':'pause'},e.origin);
 if(msg?.event==='ready'){
  const player=e.source;
  subscribeFilm(player);
  startWithSound(player);
  setTimeout(()=>{
   if(player!==$('movie')?.querySelector('iframe')?.contentWindow)return;
   if(!playerStarted)offerSound();
   else player.postMessage({method:'getMuted'},e.origin);
  },2300);
 }
 if(msg?.event==='error'&&msg.data?.method==='play')offerSound();
 if(msg?.event==='playing'){
  playerStarted=true;
  $('audioStart')?.remove();
  e.source.postMessage({method:'getMuted'},e.origin);
 }
 if(msg?.method==='getMuted'){
  if(msg.value)offerSound();else if(playerStarted)$('audioStart')?.remove();
 }
 if(msg?.event==='ended'){
  stopMedia();
  if(pos===0)showFilmContext();
  return;
 }
 if(msg?.event!=='timeupdate')return;
 subtitle(msg.data.seconds);
});
function playBeatMedia(){
 if(pos===0&&currentBeat===1&&navigator.onLine)film();
 if(pos===9&&currentBeat===1){
   const v=stage.querySelector('video');
   v.hidden=false;v.muted=true;v.playsInline=true;v.currentTime=0;
   v.play().catch(()=>{v.controls=true});
 }
}
function syncBeat(i){
 stopMedia();currentBeat=i;syncPresenter();
 const s=slides[pos],token=++generation;
 if(pos===0&&i===2)showFilmContext();
 const blind=pos===0&&i<2;
 $('brand').textContent=blind?'UET':'Anthropic';
 $('chapter').textContent=s.section;
 $('deck').dataset.beat=i;
 if(pos===0)$('openingTitle').textContent=i===2?'Chính sách xúc tiến hỗn hợp':'Bạn nhớ gì sau đoạn phim?';
 for(const el of stage.querySelectorAll('[data-reveal]'))el.style.visibility=+el.dataset.reveal<=i?'visible':'hidden';
 for(const el of stage.querySelectorAll('[data-select]'))el.classList.toggle('selected',+el.dataset.select===i);
 if($('focusLabel'))loopTyping($('focusLabel'),s.labels[i],token);
 for(const p of stage.querySelectorAll('.reply')){
  const n=+p.closest('.turn').dataset.reveal;
  p.textContent=n<i?p.dataset.text:'';
  if(n===i)loopTyping(p,p.dataset.text,token);
 }
 const swap=stage.querySelector('.swap');
 if(swap)swap.classList.toggle('second',i>0);
}
function advance(dir){if(!claudeModel.move(dir))go(pos+dir,dir<0)}
function render(last=false){
 stopMedia();
 const s=slides[pos],h=headings[pos];
 $('deck').className=s.theme;
 $('deck').dataset.page=pos+1;
 stage.innerHTML=`<section>${pos&&pos!==20?'<div class="prompt">claude ❯ <span id="focusLabel"></span>▍</div>':''}${h?`<div class="heading">${pos===21?spot(0):''}<h1>${h[0]}</h1></div>${h[1]?'<p class="lead">'+h[1]+'</p>':''}`:''}<div class="main">${body()}</div></section>`;
 if($('playFilm')){ $('playFilm').onclick=film; $('exitFilm').onclick=stopMedia; }
 claudeModel.setSlide(pos,last)
}
function go(i,last=false){if(i<0||i>=slides.length)return;pos=i;history.replaceState(null,'','#'+(i+1));render(last)}
function show(title,html){$('body').innerHTML='<h2>'+title+'</h2>'+html;if(!panel.open)panel.showModal();panel.scrollTop=0}
function source(id){
 const [name,desc,links]=sources[id];
 return '<article><b>'+name+'</b><p>'+desc+'</p>'+links.map((url,i)=>`<a href="${url}" target="_blank" rel="noopener">Xem tài liệu ${i+1} ↗</a> `).join('')+'</article>'
}
stage.onclick=e=>{
 const b=e.target.closest('button')?.dataset;
 if(b?.group){const [name,ids]=groups[b.group];return show(name,ids.split(' ').map(source).join(''))}
 if(b?.photo)return show('Tư liệu gốc','<img class="original" src="media/'+b.photo+'" alt="Hình tư liệu gốc">');

 if(e.target.closest('a,button,video,iframe'))return;
 const target=e.target.closest('.row,.turn,[data-select],.result');
 if(target)claudeModel.select(Number(target.dataset.select??target.querySelector('[data-step]').dataset.step));
};
function openSpeech(){window.open('loi-thoai.html#'+(pos+1),'_blank','noopener')}
// Chỉ gửi số trang và vị trí hiện tại, không nạp lời thoại vào cửa sổ trình chiếu.
let presenter;
const localPresentation=location.protocol==='file:'||['localhost','127.0.0.1'].includes(location.hostname);
function syncPresenter(){
 if(presenter&&!presenter.closed)presenter.postMessage({type:'slide',slide:pos+1,beat:currentBeat},location.protocol==='file:'?'*':location.origin)
}
function openPresenter(){
 if(!localPresentation){openSpeech();return}
 if(presenter&&!presenter.closed){syncPresenter();return}
 const path=location.protocol==='file:'?'../content/loi-thoai.html':'loi-thoai.html';
 presenter=window.open(path+'#'+(pos+1)+'.'+currentBeat,'_blank','popup,width=780,height=850');
}
window.addEventListener('message',e=>{
 if(!presenter||e.source!==presenter||e.origin!==location.origin)return;
 if(e.data?.type==='advance'&&[1,-1].includes(e.data.direction)&&!panel.open)advance(e.data.direction)
});
$('brand').onclick=()=>show('Mục lục',`<p><a target="_blank" rel="noopener" href="loi-thoai.html#${pos+1}">Đọc lời thoại trang này</a></p>`+slides.map((s,i)=>'<button class="jump" data-go="'+i+'">'+String(i+1).padStart(2,'0')+' · '+s.title+'</button>').join(''));
$('body').onclick=e=>{const b=e.target.closest('[data-go]');if(b){panel.close();go(+b.dataset.go)}};
$('close').onclick=()=>panel.close();async function toggleFullscreen(){try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{show('Toàn màn hình','<p>Chọn chế độ toàn màn hình trong trình đơn của trình duyệt.</p>')}};
document.onkeydown=e=>{if(panel.open||e.target.closest?.("input,textarea,select,[contenteditable]")||e.altKey||e.metaKey||e.ctrlKey)return;const key=e.key.toLowerCase();
 if(stage.querySelector('#movie iframe')){
  if(key==='escape'){stopMedia();return}
  if(key===' '){e.preventDefault();const w=$('movie').querySelector('iframe').contentWindow;w.postMessage({method:'getPaused'},'https://player.vimeo.com');return}
 }
 if(['arrowright','pagedown'].includes(key)||(key===' '&&!e.target.closest('button,a'))){e.preventDefault();if(!e.repeat)advance(1)}else if(['arrowleft','pageup'].includes(key)){e.preventDefault();if(!e.repeat)advance(-1)}else if(key==='r')claudeModel.reset();else if(key==='f')toggleFullscreen();else if(key==='m')$('brand').click();else if(key==='n'&&!e.repeat)openPresenter()};
let touch;stage.ontouchstart=e=>{touch=e.touches.length===1?e.touches[0]:null};stage.ontouchend=e=>{if(!touch)return;const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.6)advance(dx<0?1:-1);touch=null};
window.onhashchange=()=>{pos=hashIndex();render()};render();
