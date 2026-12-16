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
const ic=d=>`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I={
 book:ic('<path d="M24 12C19 9 12 9 7 11v25c5-2 12-2 17 1 5-3 12-3 17-1V11c-5-2-12-2-17 1z"/><path d="M24 12v25"/>'),
 ad:ic('<path d="M8 20v8h8l14 8V12L16 20z"/><path d="M36 18c2.5 3 2.5 9 0 12"/><path d="M12 28l2 10h5l-2-10"/>'),
 pr:ic('<path d="M24 6l14 5v11c0 9-6 15-14 18-8-3-14-9-14-18V11z"/><path d="M17 24l5 5 9-10"/>'),
 mail:ic('<rect x="6" y="12" width="36" height="24" rx="2"/><path d="M7 14l17 12 17-12"/>'),
 tag:ic('<path d="M7 25V8h17l17 17-17 16z"/><circle cx="16" cy="16" r="2.5"/>'),
 people:ic('<circle cx="17" cy="16" r="5"/><circle cx="33" cy="19" r="4"/><path d="M6 39c0-8 5-12 11-12s11 4 11 12"/><path d="M30 29c6-1 11 2 12 9"/>'),
 box:ic('<path d="M24 5l16 9v20l-16 9-16-9V14z"/><path d="M8 14l16 9 16-9M24 23v20"/>'),
 flag:ic('<path d="M11 43V6"/><path d="M11 8h26l-7 9 7 9H11"/>'),
 check:ic('<circle cx="24" cy="24" r="17"/><path d="M15 25l7 7 12-14"/>'),
 alert:ic('<path d="M24 6L44 40H4z"/><path d="M24 20v10M24 35v.5"/>'),
 eye:ic('<path d="M3 24s8-13 21-13 21 13 21 13-8 13-21 13S3 24 3 24z"/><circle cx="24" cy="24" r="6"/>'),
 chart:ic('<path d="M7 7v34h35"/><path d="M15 33V24M24 33V16M33 33V10"/>'),
 trophy:ic('<path d="M15 7h18v13c0 6-4 10-9 10s-9-4-9-10z"/><path d="M15 11H7c0 7 3 10 8 11M33 11h8c0 7-3 10-8 11M24 30v8M16 42h16"/>'),
 link:ic('<path d="M20 28l8-8M17 22l-4 4a7 7 0 0 0 10 10l4-4M31 26l4-4a7 7 0 0 0-10-10l-4 4"/>'),
 target:ic('<circle cx="24" cy="24" r="17"/><circle cx="24" cy="24" r="9"/><circle cx="24" cy="24" r="2"/>')
};
const tiles=(items,cols=items.length)=>{const seen=new Set();return `<div class="tiles" style="--cols:${cols}">${items.map(([icon,label,text,n,extra=''])=>{const first=!seen.has(n);seen.add(n);return `<div class="tile" data-select="${n}" data-reveal="${n}">${first?spot(n):'<i class="ph"></i>'}<span class="ico">${I[icon]}</span><b>${label}</b>${text?`<span class="t">${text}</span>`:''}${extra?`<em>${extra}</em>`:''}</div>`}).join('')}</div>`};
const stat=(i,icon,big,text)=>`<div class="stat" data-select="${i}" data-reveal="${i}">${spot(i)}<span class="ico">${I[icon]}</span><strong>${big}</strong><span class="t">${text}</span></div>`;
const colhead=(icon,cls,text)=>`<div class="colhead"><span class="ico ${cls}">${I[icon]}</span><small>${text}</small></div>`;
const thumb=(file,cls='')=>`<span class="thumb ${cls}"><img src="media/${file}" alt=""></span>`;
const jstage=(n,first,step,file,tool,text)=>`<div class="stage" data-select="${n}" data-reveal="${n}">${first?spot(n):'<i class="ph"></i>'}<small>${step}</small>${thumb(file)}<b>${tool}</b><span class="t">${text}</span></div>`;
const vcard=(i,visual,title,text,fix='')=>`<div class="vcard" data-reveal="${i}">${spot(i)}<div class="vis">${visual}</div><div><b>${title}</b><p>${text}</p>${fix?`<p class="fix"><em>Nên</em> ${fix}</p>`:''}</div></div>`;
const quiz=(opts,right,why)=>`<div class="quiz">${opts.map((t,i)=>`<div class="opt${i===right?' right':''}" data-select="${i===right?1:-1}"><i>${'ABCD'[i]}</i><span>${t}</span>${i===right?spot(1):'<em class="ph"></em>'}</div>`).join('')}</div><div class="why" data-reveal="1"><b>Đáp án ${'ABCD'[right]}.</b> ${why}</div>`;
const groups=[
 ['Bài giảng','T1 T2','3, 4, 8, 12, 14','Chương 9 và năm quyết định quảng cáo.'],
 ['Phim và cam kết','V1 A1 A2 A3 A17','1, 4, 7, 15','Câu chuyện đôi lót giày và phản hồi của báo chí.'],
 ['Khảo sát và lượt tải','A4 A5 A6','5, 6, 13, 18','Ipsos đo ghi nhớ. Appfigures ước tính lượt tải.'],
 ['Ưu đãi nghiên cứu','A7','8, 15, 16','Giá, giới hạn và điều khoản gia hạn.'],
 ['Khách hàng tổ chức','A8 A9 A12 A13 A14 V2','9, 10, 17, 19','Tư vấn riêng và trường hợp Money Forward.'],
 ['Website và email','A10 A11 A18','11, 12, 16','Hội thảo, bản tin cho lập trình viên và webinar.'],
 ['Học tập và sinh viên','A19 A20','11','Claude Academy và chương trình sinh viên.'],
 ['Giải thưởng và quản trị','A15 A16','7, 13, 16','Cannes Lions 2026 và cơ cấu công ty lợi ích công cộng.']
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
 const ask=g?'':`<div class="ask"><small>Cách hỏi của Ipsos</small><p>Đưa <b>danh sách các hãng</b>. Hỏi hãng nào mà họ <b>nhớ đã thấy quảng cáo trong Super Bowl</b>.</p><p class="not">Không hỏi: đã từng xem quảng cáo của hãng này chưa, hay có biết hãng này không.</p></div>`;
 return split(ask+`<div class="bars">${bars}</div>`,`<div class="result" data-reveal="${data.length}">${spot(data.length)}<div class="number">${g?'+'+Math.round(100*diff/data[0].value)+'%':diff}</div><b>${g?'Tăng khoảng '+num(diff)+' lượt tải':'điểm phần trăm giữa Gemini và Claude'}</b><p>${g?'Chưa đủ số liệu để nói là nhờ quảng cáo: Opus 4.6 ra mắt 05/02, phim đã lên mạng từ trước trận đấu.':'Đây mới là nhớ đã thấy quảng cáo. Chưa chắc họ nhớ đúng lời hứa của Claude.'}</p></div>`)
}
function body(){
 switch(pos){
 case 0:return split(`<div class="intro"><h1 id="openingTitle">Bạn nhớ gì sau đoạn phim?</h1><div data-reveal="1">${row(1,'Bạn nhớ nhất chi tiết nào?','Thương hiệu trong phim hứa điều gì?')}</div><div data-reveal="2">${row(2,'Anthropic và trợ lý AI Claude')}</div></div>`,`<div class="cover">${spot(0)}<div data-reveal="1">${movie()}</div></div>`);
 case 1:return split('<h1>Bạn có rủ nhóm đồ án dùng Claude?</h1><p class="lead">Bạn vừa sửa được lỗi trong bài lập trình nhờ Claude. Cả nhóm cũng muốn thử.</p>',terminal([['Sinh viên','Vì sao bài của mình vẫn sai một bộ kiểm thử?'],['Nhóm nghiên cứu','Nếu cả nhóm cùng dùng thì ai trả tiền?'],['Nhà trường','Ai quản lý tài khoản cho từng khoa?']]));
 case 2:return tiles([['ad','Quảng cáo','Đưa lời hứa đến đông người',0,'Phim Super Bowl 2026'],['pr','Quan hệ công chúng (PR)','Giải thích cam kết, tạo niềm tin',1,'Cam kết không quảng cáo · RSP'],['tag','Kích thích tiêu thụ','Lý do hành động sớm',2,'Claude Team cho nhà khoa học'],['people','Bán hàng cá nhân','Giải đáp yêu cầu riêng',3,'Trang Liên hệ bán hàng, từ 500 ghế'],['mail','Trực tiếp và trực tuyến','Tiếp cận người quan tâm, nhận phản hồi',4,'Bản tin · trang hội thảo']])+row(5,'Truyền thông marketing tích hợp (IMC)','Dù xem phim hay đọc bài viết, người dùng vẫn nhận được cùng một thông điệp.');
 case 3:return split(row(0,'Mục tiêu (Mission)','Người xem nhớ điểm khác biệt của Claude.')+row(1,'Ngân sách (Money)','Tiếp cận nhiều người hay nhắc lại nhiều lần?')+row(2,'Thông điệp (Message) · Phương tiện (Media)','Ai chi phối lời khuyên của AI? · Super Bowl tại Mỹ và YouTube.')+row(3,'Đo lường (Measurement)','Người xem nhớ gì? Doanh số và lợi nhuận thay đổi ra sao?'),movie());
 case 4:case 5:return plot(pos-4);
 case 6:return split(row(0,'Truyền thông doanh nghiệp','Bài 04/02: không liên kết tài trợ, nhà quảng cáo không chi phối câu trả lời. Công khai RSP và cơ cấu công ty lợi ích công cộng.')+row(1,'Quảng bá sản phẩm','Bài công bố Claude Opus 4.6 ngày 05/02, cùng tuần Super Bowl.')+row(2,'Quan hệ báo chí','TechCrunch đưa tin và đăng phản hồi của OpenAI: quảng cáo của họ nằm dưới câu trả lời, có nhãn.'),caption('cam-ket.webp','Bài công bố ngày 04/02/2026'));
 case 7:return split(row(0,'1. Mục tiêu','Thu hút khách hàng tổ chức tiềm năng: nhóm nghiên cứu dùng thử sớm.')+row(1,'2. Hình thức','Giảm phí ghế Standard từ 20 xuống 0 USD trong 12 tháng.')+row(2,'3. Chương trình','Trưởng nhóm nộp đơn, duyệt 5–7 ngày. 10.000 suất, 1–25 ghế. Hết 12 tháng gia hạn theo giá lúc đó.')+row(3,'4. Đo lường (đề xuất)','Tỷ lệ nhóm được mời nộp đơn trong 14 ngày kể từ khi nhận lời mời.'),`<div class="offer"><div class="was">Giá thường <s>20 USD</s> mỗi tháng</div><div class="number">0 USD</div><b>mỗi tháng cho một ghế Standard</b><p>Trong 12 tháng đầu, cho nhóm nghiên cứu được xác minh</p><button class="doc" data-photo="dieu-khoan.png">Xem điều khoản ngày 27/08/2026 ↗</button></div>`);
 case 8:return split(tiles([['tag','Tự mua','Enterprise bằng thẻ, hoặc chat lấy báo giá',0,'Có thật · vài phút'],['people','Đội bán hàng','Chỉ thương vụ phức tạp',1,'Có thật · 500+ ghế, BAA']],2)+row(2,'Trường mua 600 tài khoản','Giả định. Nhân viên hỏi lại cách trường cấp tài khoản.')+row(3,'Ba dấu hiệu bán hàng cá nhân','Hỏi đáp hai chiều. Theo từng khách. Giữ quan hệ sau bán.'),caption('tu-van.png','Trang Liên hệ bán hàng của Claude'));
 case 9:return split(row(0,'Đồng nghiệp chia sẻ','Một nhóm nhỏ thử Claude Code để rà soát mã.')+row(1,'Hơn 200 kỹ sư khác xin dùng','Sau khi xem đồng nghiệp chia sẻ.')+row(2,'Tháng 7 triển khai rộng','Tháng 8 mới tập huấn cùng Anthropic.')+row(3,'Truyền miệng nội bộ','Trang gốc chỉ nhắc Anthropic ở buổi tập huấn, không nói ai bán hợp đồng.'),`<figure><div class="screen"><img src="media/demo-preview.webp" alt="Minh họa cách dùng Claude Code"><video muted playsinline controls hidden src="media/claude-code-demo.mp4"></video></div><figcaption>Minh họa Claude Code · <button data-photo="ky-su.png">Xem bài gốc ↗</button></figcaption></figure>`);
 case 10:return `<div class="duo"><div class="duo-i" data-select="0" data-reveal="0">${spot(0)}<div class="tags"><em>Website</em></div>${caption('hoi-thao.png','Trang hội thảo về triển khai Claude')}<p>Buổi trực tuyến và bản ghi. Đăng ký để xem.</p></div><div class="duo-i" data-select="1" data-reveal="1">${spot(1)}<div class="tags"><em>Email</em><em>Trực tiếp</em></div>${caption('ban-tin.png','Bản tin cho lập trình viên')}<p>Gửi hằng tháng đến email đã đăng ký.</p></div><div class="duo-i" data-select="2" data-reveal="2">${spot(2)}<div class="tags"><em>Website</em></div><div class="big"><span class="ico">${I.book}</span><b>Claude Academy</b></div><p>Khóa học miễn phí về Claude và AI.</p></div><div class="duo-i" data-select="3" data-reveal="3">${spot(3)}<div class="tags"><em class="alt">Cộng đồng</em></div><div class="big"><span class="ico">${I.people}</span><b>Đại sứ sinh viên</b></div><p>Câu lạc bộ ở trường, hỗ trợ 3.600 USD. Đợt thu 2026 đã đóng.</p></div></div>`;
 case 11:return split(`<div class="inbox"><small>Đề xuất của nhóm · chưa phải việc Anthropic đã làm</small><div class="mailrow" data-select="0" data-reveal="0">${spot(0)}<i>A</i><div><span>Đội bán hàng Claude</span><b>Mời trường trao đổi về Claude</b></div></div><div class="mailrow" data-reveal="0"><span class="ph"></span><i>B</i><div><span>Đội bán hàng Claude</span><b>Giảng viên chuyển khoa, ai đổi quyền truy cập Claude?</b></div></div></div>`,row(1,'Đối tượng và mục tiêu','Cán bộ công nghệ đã đồng ý nhận thư. Mục tiêu: đặt lịch tư vấn.')+row(2,'Thử nghiệm','Chia ngẫu nhiên theo trường. Chỉ đổi tiêu đề.')+'<div class="ab" data-reveal="2"><div>Thư A<small>một nửa số trường</small></div><div>Thư B<small>một nửa số trường</small></div></div>'+row(3,'Đánh giá','Tỷ lệ đặt lịch trong 14 ngày, tính riêng từng nhóm.')+'<button class="doc" data-photo="quy-trinh.png">Bốn bước trong bài giảng ↗</button>');
 case 12:return split(row(0,'Hai tiêu chí','Mục tiêu do nhóm suy ra. Kết quả do bên ngoài công bố.')+stat(1,'chart','41 → 7','hạng App Store Mỹ, lượt tải Mỹ +32%. Chưa tách được phần do quảng cáo')+stat(2,'trophy','Grand Prix','Film Grand Prix, Cannes Lions 2026, trao cho hai phim của Claude')+stat(3,'eye','11%','Giới hạn: chỉ 11% nhớ đã thấy quảng cáo Claude. Chưa có số liệu lợi nhuận'),caption('keep-thinking.webp','Khung hình từ chiến dịch Keep Thinking'));
 case 13:return `<div class="journey">${jstage(0,1,'Biết đến →','keep-thinking.webp','Quảng cáo','Nhớ lời hứa')}${jstage(0,0,'Tin →','cam-ket.webp','PR','Tin lời hứa')}${jstage(1,1,'Quan tâm →','hoi-thao.png','Trực tiếp và trực tuyến','Nhận phản hồi')}${jstage(1,0,'Dùng thử →','dieu-khoan.png','Kích thích tiêu thụ','Lý do dùng thử sớm')}${jstage(2,1,'Quyết định','tu-van.png','Bán hàng cá nhân','Chốt hợp đồng')}</div><div class="flow" data-select="3" data-reveal="3"><div class="pull">${spot(3)}<b>Kéo</b><span>Quảng cáo, PR, nội dung trực tuyến</span></div><div class="push"><b>Đẩy</b><span>Ưu đãi, bán hàng cá nhân</span></div></div>`;
 case 14:return `<div class="chain" data-select="0" data-reveal="0">${spot(0)}<div><small>Tình huống giả định · lời hứa bị đứt</small><p><span>Thư mời hứa giải đáp chuyện chuyển khoa</span><i>≠</i><span>Buổi gặp chỉ bàn về giá</span></p></div></div><div class="promise"><div class="pcard" data-select="1" data-reveal="1">${spot(1)}<b>Quảng cáo và PR</b><div class="pair">${thumb('film.webp')}${thumb('cam-ket.webp')}</div><p>Cùng một lời hứa: nhà quảng cáo không chi phối câu trả lời của Claude.</p></div><div class="pcard" data-select="2" data-reveal="2">${spot(2)}<b>Ưu đãi và email</b><div class="pair">${thumb('dieu-khoan.png','top')}</div><p>Nói rõ điều kiện: 0 USD trong 12 tháng, sau đó theo giá lúc đó.</p></div></div>`;
 case 15:return tiles([['box','Sản phẩm','Phải thử mới biết hợp',0,'Ưu đãi · Hội thảo · Tư vấn riêng'],['people','Khách hàng','Cá nhân, nhóm nghiên cứu, tổ chức',1,'Quảng cáo · Ưu đãi · Tư vấn riêng'],['flag','Định vị','Không gian để suy nghĩ',2,'Quảng cáo · PR · RSP']],3)+`<div class="ladder" data-reveal="1"><div><small>Sinh viên</small>${thumb('keep-thinking.webp')}<b>Quảng cáo</b><span class="t">Xem phim, tải thử</span></div><i>→</i><div><small>Nhóm nghiên cứu</small>${thumb('dieu-khoan.png','top')}<b>Kích thích tiêu thụ</b><span class="t">Ưu đãi 0 USD</span></div><i>→</i><div><small>Trường, doanh nghiệp</small>${thumb('tu-van.png','top')}<b>Bán hàng cá nhân</b><span class="t">Đội bán hàng, từ 500+ ghế</span></div></div>`;
 case 16:return row(0,'Bạn ưu tiên mục tiêu nào?','Mười trường hỏi. Một trường sắp mua 600 tài khoản.')+split(row(1,'A. Hướng dẫn chung','Một buổi trực tuyến cho cả mười trường.',0),row(2,'B. Tư vấn riêng','Kế hoạch dùng thử riêng với trường sắp mua.',0))+`<div class="row verdict" data-reveal="3">${spot(3)}<div><b>Công cụ chủ đạo: bán hàng cá nhân</b><p><em>Bài giảng</em> Bán hàng cá nhân phổ biến khi hướng tới khách hàng tổ chức, có nhiều bên duyệt và yêu cầu riêng.</p><p><em>Thực tế</em> Anthropic tự công bố trong bản cáo bạch 11/2026: một phần lớn doanh thu đến từ khách hàng doanh nghiệp, hãng đang mở rộng đội bán hàng trực tiếp.</p></div></div>`;
 case 17:return tiles([['people','Bán hàng cá nhân','Tỷ lệ ký hợp đồng sau tư vấn',0],['mail','Trực tiếp và trực tuyến','Tỷ lệ đặt hẹn và tham dự',0],['tag','Kích thích tiêu thụ','Tỷ lệ nộp đơn trong 14 ngày kể từ lời mời',0],['ad','Quảng cáo','Tỷ lệ nhớ đúng thương hiệu và lời hứa',1],['pr','PR','Tỷ lệ hiểu đúng cam kết, trước và sau',1]])+split(row(2,'Thử hai bản phim','Chỉ thay lúc tên Claude xuất hiện.'),row(3,'Đo lợi nhuận tăng thêm','So với nhóm đối chứng, trừ chi phí.'));
 case 18:return `<div class="vgroup">`+colhead('check','good','Làm tốt')+`<div class="vrow c2">`+vcard(0,thumb('cam-ket.webp'),'Lời hứa nhất quán','Phim và bài công bố cùng một cam kết.')+vcard(1,thumb('ky-su.png'),'Tận dụng truyền miệng','Hơn 200 kỹ sư tự xin dùng Claude Code. Anthropic đăng lại thành nghiên cứu tình huống.')+`</div></div><div class="vgroup">`+colhead('alert','bad','Chưa tốt')+`<div class="vrow c3">`+vcard(2,'<strong class="big">11%</strong>','Ghi nhớ thấp nhất nhóm','11% nhớ đã thấy quảng cáo Claude. Chưa đủ số liệu để biết nguyên nhân.','Thử bản cho tên Claude xuất hiện sớm hơn, rồi đo lại.')+vcard(3,'<span class="ico bad">'+I.alert+'</span>','Lời hứa dễ bị chất vấn','Đối thủ phản hồi. Chưa tách được tác động từng công cụ.','Đo chung một bộ chỉ số, công khai bằng chứng.')+vcard(4,'<span class="ico bad">'+I.tag+'</span>','Ưu đãi lệch kênh trực tuyến','Hết suất cho phòng nghiên cứu máy tính, AI, kỹ thuật. Chỉ ghi trong phần hỏi đáp.','Báo hết suất cạnh nút đăng ký, gợi ý gói Team.')+`</div></div>`;
 case 19:return `<div class="recap" data-reveal="0">${[['ad','Quảng cáo','Nhớ lời hứa',1],['pr','PR','Tin lời hứa'],['mail','Trực tiếp và trực tuyến','Nhận phản hồi'],['tag','Kích thích tiêu thụ','Dùng thử sớm'],['people','Bán hàng cá nhân','Chốt hợp đồng',1]].map(([ic,n,t,hl])=>`<div class="chip${hl?' hl':''}"><span class="ico">${I[ic]}</span><b>${n}</b><span class="t">${t}</span></div>`).join('')}</div>`+row(0,'Kết luận','Quảng cáo thành công nhất về thu hút chú ý. Bán hàng cá nhân chủ đạo ở bước quyết định mua.')+tiles([['target','Bài học 1','Chọn công cụ theo trở ngại của người mua',1],['link','Bài học 2','Phối hợp bằng một lời hứa nhất quán',2],['chart','Bài học 3','Đo theo đúng mục tiêu',3]],3);
 case 20:return quiz(['Tỷ lệ người tự kể ra tên Claude khi không được gợi ý tên hãng','Tỷ lệ người nhớ đã thấy quảng cáo Claude khi có danh sách hãng','Tỷ lệ người nhớ đúng lời hứa không chèn quảng cáo của Claude','Tỷ lệ người xem phim rồi tải Claude trong ba ngày sau trận'],1,'Ipsos đưa danh sách hãng rồi hỏi nhớ đã thấy quảng cáo của hãng nào: đây là ghi nhớ có gợi ý. A và C là cách đo nhóm đề xuất ở trang 18, chưa có số liệu. Khảo sát không đo lượt tải (trang 5).');
 case 21:return quiz(['Quảng cáo','Quan hệ công chúng','Kích thích tiêu thụ','Bán hàng cá nhân'],3,'Bài giảng: bán hàng cá nhân phổ biến khi hướng tới khách hàng tổ chức. Anthropic dành đội bán hàng cho thương vụ phức tạp như từ 500 ghế (trang 9, 17).');
 case 22:return quiz(['Quảng cáo Super Bowl mang về khoảng 36.000 lượt tải tại Mỹ','Toàn cầu chỉ tăng 15%, nên phần tăng ở Mỹ chắc chắn nhờ quảng cáo','Lượt tải tại Mỹ tăng khoảng 32%, chưa tách được phần do quảng cáo','Opus 4.6 ra mắt ngày 05/02 nên là nguyên nhân chính của mức tăng'],2,'A quy hết mức tăng cho quảng cáo. B và D dùng dữ kiện thật nhưng chọn một nguyên nhân khi chưa có nhóm đối chứng. Số liệu công khai chỉ cho khẳng định mức tăng (trang 6, 13).');
 case 23:return split('<h1>Bạn sẽ giới thiệu Claude với bạn bè thế nào?</h1>'+row(0,'Rủ bạn thử trên một việc thật','Một đoạn mã, một bài cần đọc, một câu hỏi đang cần giải.')+row(1,'Kể điều bạn ấy tự kiểm chứng được','Claude gợi ý gì, kết quả ra sao. Lời giới thiệu như vậy góp phần tạo tài sản thương hiệu.'),`<div class="bye">${spot(2)}<h2 data-reveal="2">Cảm ơn cô và các bạn!</h2></div>`);
 case 24:return `<div class="library">${groups.map(([name,ids,pages,desc],i)=>`<button data-group="${i}"><small>Trang ${pages}</small><b>${name}</b><p>${desc}</p><u>Xem nguồn ↗</u></button>`).join('')}</div>`;
 case 25:return row(0,'33% − 11% = 22 điểm phần trăm','Chênh lệch giữa Gemini và Claude trong khảo sát của Ipsos: tỷ lệ nhớ đã thấy quảng cáo của hãng trong Super Bowl LX, hỏi hôm sau và có danh sách hãng.')+row(1,'(148.000 − 112.000) / 112.000 ≈ 32%','Lượt tải Claude trên iOS và Android tại Mỹ từ 08–10/02 so với 05–07/02/2026, theo ước tính của Appfigures.')+row(2,'Hai con số trả lời hai câu hỏi khác nhau','Khảo sát đo mức độ ghi nhớ. Lượt tải cho thấy hành vi thay đổi, nhưng chưa xác định được nguyên nhân.');
 }
}
const headings=[
 null,null,['Năm nhóm công cụ xúc tiến','Cùng một website có thể phục vụ nhiều mục tiêu.'],
 ['Vì sao chọn Super Bowl?','Phân tích chiến dịch tại Mỹ tháng 2/2026 theo năm quyết định quảng cáo.'],
 ['Bao nhiêu người nhớ quảng cáo Super Bowl của từng hãng?','Ipsos · Hỏi người tiêu dùng ngày 09/02/2026, hôm sau Super Bowl LX. Nhóm công ty công nghệ.'],
 ['Lượt tải thay đổi thế nào?','Appfigures · Lượt tải Claude ước tính trên iOS và Android tại Mỹ, tháng 2/2026. Super Bowl diễn ra ngày 08/02.'],
 ['Quảng cáo cho Claude hay trong Claude?','Bài giảng nêu năm chức năng PR. Nhóm có dẫn chứng cho ba chức năng dưới đây.'],
 ['Giá 0 đô, vì sao cần đăng ký sớm?','Claude Team cho nhóm nghiên cứu, theo bốn bước kích thích tiêu thụ của bài giảng.'],
 ['Khi nào cần một nhân viên bán hàng?','Trang Liên hệ bán hàng của Claude chia khách thành hai đường.'],['Vì sao các kỹ sư muốn thử Claude Code?','Theo nghiên cứu tình huống Money Forward do Anthropic công bố.'],
 ['Bốn hoạt động thật của Anthropic trên mạng','Bài giảng nêu bốn hình thức trực tuyến: website, email, quảng cáo và khuyến mại trực tuyến, cộng đồng web.'],
 ['Bạn sẽ mở thư nào?','Thử nghiệm do nhóm đề xuất, để minh họa cách đánh giá.'],
 ['Quảng cáo là công cụ thành công nhất','Có mục tiêu để đối chiếu và kết quả do bên ngoài công bố.'],
 ['Năm công cụ đi theo hành trình của người mua','Vai trò là chặng mỗi công cụ phụ trách, mục tiêu là kết quả cần đạt ở chặng đó. Thứ tự do nhóm phân tích.'],
 ['Lời hứa có nhất quán không?','Cùng một lời hứa ở mọi lần tiếp xúc (IMC).'],
 ['Ba đặc điểm quyết định công cụ phù hợp','Sản phẩm, khách hàng mục tiêu và định vị thương hiệu. Cách ghép công cụ với khách hàng là phân tích của nhóm.'],
 ['Công cụ nào giữ vai trò chủ đạo?','Thử chọn qua tình huống giả định · Đội bán hàng chỉ đủ thời gian cho một phương án.'],
 ['Mỗi công cụ cần một cách đo riêng','Đặt mục tiêu → chọn chỉ số theo mục tiêu → so với nhóm đối chứng → trừ chi phí. Chỉ số do nhóm đề xuất.'],
 ['Anthropic phối hợp tốt và chưa tốt ở đâu?','Đánh giá của nhóm dựa trên nguồn công khai.'],
 ['Kết luận và bài học','Cách chọn và phối hợp công cụ xúc tiến hỗn hợp.'],
 ['Con số 11% đo điều gì?','Câu hỏi 1/3 · Giơ tay chọn A, B, C hoặc D.'],
 ['Theo bài giảng, công cụ nào phổ biến khi hướng tới khách hàng tổ chức?','Câu hỏi 2/3 · Giơ tay chọn A, B, C hoặc D.'],
 ['Lượt tải Claude tại Mỹ tăng 32% quanh Super Bowl. Kết luận nào đúng?','Câu hỏi 3/3 · Giơ tay chọn A, B, C hoặc D.'],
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
 stage.innerHTML=`<section>${pos&&pos!==23?'<div class="prompt">claude ❯ <span id="focusLabel"></span>▍</div>':''}${h?`<div class="heading">${[20,21,22,24].includes(pos)?spot(0):''}<h1>${h[0]}</h1></div>${h[1]?'<p class="lead">'+h[1]+'</p>':''}`:''}<div class="main">${body()}</div></section>`;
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
 if(['arrowright','arrowdown','pagedown'].includes(key)||(key===' '&&!e.target.closest('button,a'))){e.preventDefault();if(!e.repeat)advance(1)}else if(['arrowleft','arrowup','pageup'].includes(key)){e.preventDefault();if(!e.repeat)advance(-1)}else if(key==='r')claudeModel.reset();else if(key==='f')toggleFullscreen();else if(key==='m')$('brand').click();else if(key==='n'&&!e.repeat)openPresenter()};
// Cuộn chuột: mỗi lần cuộn đi một bước như phím mũi tên. Một cú vuốt bàn di chuột hay cuộn liền tay chỉ tính một bước. Nếu cửa sổ nhỏ làm trang tràn thì cuộn hết trang trước.
let wheelSum=0,wheelBusy=false,wheelIdle;
const canScroll=(el,d)=>{for(;el&&el!==document.body;el=el.parentElement){const o=getComputedStyle(el).overflowY;if(/auto|scroll/.test(o)&&el.scrollHeight>el.clientHeight+1&&(d>0?el.scrollTop+el.clientHeight<el.scrollHeight-1:el.scrollTop>0))return true}const r=document.scrollingElement;return d>0?r.scrollTop+innerHeight<r.scrollHeight-1:r.scrollTop>0};
window.addEventListener('wheel',e=>{
 if(panel.open||e.ctrlKey)return;
 const d=(Math.abs(e.deltaY)>=Math.abs(e.deltaX)?e.deltaY:e.deltaX)*(e.deltaMode===1?40:e.deltaMode===2?innerHeight:1);
 if(!d||canScroll(e.target,d))return;
 e.preventDefault();
 clearTimeout(wheelIdle);wheelIdle=setTimeout(()=>{wheelBusy=false;wheelSum=0},180);
 if(wheelBusy)return;
 if(Math.sign(d)!==Math.sign(wheelSum))wheelSum=0;
 wheelSum+=d;
 if(Math.abs(wheelSum)>=40){wheelBusy=true;wheelSum=0;advance(d>0?1:-1)}
},{passive:false});
let touch;stage.ontouchstart=e=>{touch=e.touches.length===1?e.touches[0]:null};stage.ontouchend=e=>{if(!touch)return;const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.6)advance(dx<0?1:-1);touch=null};
window.onhashchange=()=>{pos=hashIndex();render()};render();
