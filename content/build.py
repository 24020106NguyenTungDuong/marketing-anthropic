"""Tạo dữ liệu trình chiếu và bản in từ cùng một kịch bản."""
import csv, json, re
from pathlib import Path
from html import escape

root = Path(__file__).resolve().parent
dist = root.parent / 'dist'
script = (root/'01-bai-trinh-bay.md').read_text().split('\n## ')[1:25]
guide = (root/'02-tu-lieu.md').read_text()
names = ['Tuần 14','Năm quyết định','Mother London','TechCrunch','Cam kết của Claude','Ipsos','Appfigures','Opus 4.6','Điều khoản','Tư vấn','Accenture','Hội thảo','Bản tin','Tuyển dụng','Hồ sơ doanh nghiệp','Money Forward','Cannes Lions','Quản trị Anthropic','Trợ giúp OpenAI','Hội thảo trực tuyến','Claude Academy','Chương trình sinh viên']
sources = {}
for name, (key, desc) in zip(names,re.findall(r'^- \*\*([AT]\d+)\*\*\. (.+)',guide,re.M),strict=True):
    links = re.findall(r'\]\((https[^)]+)\)',desc)
    desc = re.sub(r'\[([^]]+)\]\([^)]+\)',r'\1',desc).replace('*','')
    desc = desc.split(' Dùng trang')[0]
    desc = desc.replace('Claude is a space to think','Claude là không gian để suy nghĩ').replace('Media and Advertising, Unit 7','Truyền thông và quảng cáo, bài 7').replace('Why the biggest event stages are becoming a trust play for B2B brands','Cách các thương hiệu xây dựng niềm tin qua sự kiện lớn').replace('Tech Companies – Aided Awareness','Công ty công nghệ, nhận biết có gợi ý').replace('Introducing Claude Opus 4.6','Giới thiệu Claude Opus 4.6').replace('Claude Team plan for scientists','Gói Claude Team cho nhà khoa học').replace('Contact sales','Liên hệ đội bán hàng').replace('Enterprise Readiness: A CISO’s Guide to Deploying Claude','Hướng dẫn triển khai Claude cho người phụ trách an toàn thông tin').replace('Developer newsletter','Bản tin cho lập trình viên').replace('Enterprise Account Executive, Tokyo','Nhân viên phụ trách khách hàng doanh nghiệp tại Tokyo').replace('About the role* và *Responsibilities','Mô tả công việc và trách nhiệm').replace('About the role và Responsibilities','mô tả công việc và trách nhiệm').replace('EEA Prospectus','Bản cáo bạch tại châu Âu')
    sources[key] = [name,desc,links]
sources['V1']=['Phim gốc','Quảng cáo Super Bowl của Claude về câu hỏi tập cơ bụng.',['https://player.vimeo.com/video/1161800100','https://www.youtube.com/watch?v=kQRu7DdTTVA']]
sources['V2']=['Claude Code','Đoạn minh họa thao tác với Claude Code, không phải bản ghi buổi thử của Money Forward.',['https://github.com/anthropics/claude-code#readme']]
# Số đoạn lời thoại ở từng điểm dừng. Mỗi đoạn chỉ xuất hiện một lần.
specs=[
('Mở đầu','rose','A1 A2 A3 V1','1 1 1','Xem phim|Bạn nhớ gì?|Lời hứa của Claude'),
('Tình huống tại UET','', 'T1 A7 A8','1 1 2','Tìm lỗi|Cả nhóm dùng thử|Ai duyệt mua?'),
('Chương 9 · Xúc tiến hỗn hợp','green','T1','1 1 1 1 1 2','Quảng cáo|Quan hệ công chúng|Kích thích tiêu thụ|Bán hàng cá nhân|Trực tiếp và trực tuyến|Phối hợp nhất quán'),
('Quảng cáo','dark','T1 T2 A1 A2 V1','1 1 1 1','Mục tiêu|Ngân sách|Thông điệp và phương tiện|Đo lường'),
('Đo lường quảng cáo','', 'A4','1 1 1 1 2','Gợi ý tên thương hiệu|ChatGPT|Copilot|Claude|Nhớ đúng lời hứa?'),
('Đo lường quảng cáo','rose','A5 A6 A2','1 3 2','Ba ngày đầu|Ba ngày kế tiếp|Vì sao lượt tải tăng?'),
('Quan hệ công chúng','green','T1 A3 A6 A2 A16 A17','2 1 2','Truyền thông doanh nghiệp|Quảng bá sản phẩm|Quan hệ báo chí'),
('Kích thích tiêu thụ','','T1 A7','1 1 1 1','Mục tiêu|Hình thức|Chương trình|Đo lường'),
('Bán hàng cá nhân','dark','T1 A8 A12','1 1 1 1','Tự mua|Đội bán hàng|Trường mua 600 tài khoản|Ba dấu hiệu'),
('Ảnh hưởng của người dùng','', 'A13 A14 V2','1 1 1 1','Người giới thiệu|Dùng thử|Triển khai|Truyền miệng'),
('Trực tiếp và trực tuyến','lilac','T1 A10 A11 A18 A19 A20','1 1 1 1','Website hội thảo|Email bản tin|Website học tập|Cộng đồng sinh viên'),
('Marketing trực tiếp','', 'T1 A10','2 1 1 2','Chọn tiêu đề|Mục tiêu|Thử nghiệm|Đánh giá'),
('Công cụ thành công nhất','dark','A2 A4 A5 A6 A15','1 1 1 1','Tiêu chí|Thị trường|Ngành công nhận|Giới hạn'),
('Vai trò và mục tiêu','lilac','T1','1 1 1 1','Đầu hành trình|Giữa hành trình|Cuối hành trình|Kéo và đẩy'),
('Truyền thông marketing tích hợp','rose','T1 A1 A3 A7','1 1 2','Lời mời và buổi gặp|Phim và bài công bố|Ưu đãi và email'),
('Độ phù hợp','green','A3 A7 A8 A10 A16','1 1 1','Sản phẩm|Khách hàng|Định vị'),
('Công cụ chủ đạo','dark','T1 A8 A10 A12 A13','2 1 1 1','Bạn chọn cách nào?|Hướng dẫn chung|Tư vấn riêng|Công cụ chủ đạo'),
('Đánh giá hiệu quả','green','T1 A4 A5 A6','1 1 1 1','Đo đúng hành động|Ghi nhớ|So sánh hai phiên bản|Lợi nhuận'),
('Làm tốt và chưa tốt','rose','A2 A3 A4 A7 A13 A14 A11','1 1 1 1 1','Nhất quán lời hứa|Truyền miệng nội bộ|Ghi nhớ còn thấp|Rủi ro lời hứa|Ưu đãi lệch kênh'),
('Kết luận và bài học','lilac','T1','1 1 1 1','Tóm tắt|Chọn công cụ|Một lời hứa|Đo đúng mục tiêu'),
('Trắc nghiệm · Câu 1/3','green','A4','1 1','Bạn chọn gì?|Đáp án C'),
('Trắc nghiệm · Câu 2/3','rose','T1 A8','1 1','Bạn chọn gì?|Đáp án D'),
('Trắc nghiệm · Câu 3/3','lilac','A5 A6','1 1','Bạn chọn gì?|Đáp án B'),
('Kết luận','dark','T1 A14','1 1 2','Rủ bạn thử|Tài sản thương hiệu|Cảm ơn và trao đổi')]
slides=[]
for i,(piece,(section,theme,refs,sizes,labels)) in enumerate(zip(script,specs,strict=True)):
    _,title,time=piece.splitlines()[0].split(' · ')
    notes,tip=piece.split('**Lời nói**')[1].split('**Tư liệu**')
    paras=notes.strip().split('\n\n')
    beats=[]
    for n in map(int,sizes.split()):
        beats.append('\n\n'.join(paras[:n]).replace('**','').replace('*[','[').replace(']*',']'))
        paras=paras[n:]
    labels=labels.split('|')
    assert not paras and all(beats) and len(labels)==len(beats)
    slides.append(dict(title=title,section=section,theme=theme,refs=refs.split(),beats=beats,labels=labels,time=time,tip=tip.strip()))
def appendix(title,refs,labels,beats):
    slides.append(dict(title=title,section='Phụ lục',theme='',refs=refs.split(),labels=labels,beats=beats,time='Theo yêu cầu',tip='Chỉ mở khi thảo luận.'))
appendix('Tài liệu tham khảo','', ['Tư liệu theo chủ đề'],['Chọn một nhóm để xem nguồn và đường dẫn gốc. Các tình huống giả định tại UET do nhóm xây dựng.'])
qa=re.findall(r'^\*\*(.+?\?)\*\* (.+)',guide,re.M)
qa=[(q.replace(' như bản nháp','').replace(' trong bản nháp',''),a.replace('A9 mô tả','Thông báo hợp tác với Accenture mô tả')) for q,a in qa]
appendix('Cách đọc số liệu','T1 A4 A5 A6', ['Ghi nhớ','Lượt tải','Giới hạn của dữ liệu'],['Ipsos hỏi hôm sau Super Bowl, đưa danh sách hãng và hỏi nhớ đã thấy quảng cáo của hãng nào. Chênh lệch giữa Gemini và Claude là 22 điểm phần trăm.', 'Appfigures ước tính số lượt tải tại Mỹ trên iOS và Android. Mức tăng tương đối xấp xỉ 32%.','\n\n'.join(q+' '+a for q,a in qa)])
with (root/'03-du-lieu.csv').open() as file:
    data=list(csv.DictReader(file))
charts=[[dict(label=d['label'],value=int(d['value']),start=d['start_date'],end=d['end_date']) for d in data if d['graph']==g] for g in ['G1','G2']]
film_cues=json.loads((root/'05-loi-phim.json').read_text())
for i,(start,end,who,line) in enumerate(film_cues):
    assert (0 if not i else film_cues[i-1][1])<=start<end<=60.06 and line and who
# Chỉ đóng gói nội dung được phép trình chiếu.
public_slides=[{k:s[k] for k in ('title','section','theme','refs','labels')} for s in slides]
public_sources={
    'T1':'Bài giảng Tuần 14, Chương 9. Chính sách xúc tiến hỗn hợp.',
    'T2':'Năm quyết định khi xây dựng chương trình quảng cáo, hình 7.5.',
    'A1':'Chiến dịch quảng cáo của Claude tại Super Bowl 2026.',
    'A2':'TechCrunch, 04/02/2026. Nội dung quảng cáo và phản hồi của OpenAI.',
    'A3':'Anthropic, 04/02/2026. Cam kết về quảng cáo trong cuộc trò chuyện với Claude.',
    'A4':'Ipsos, tháng 3/2026, trang 6. Tỷ lệ người nhớ đã thấy quảng cáo của hãng trong Super Bowl, hỏi hôm sau và có danh sách hãng.',
    'A5':'TechCrunch, 13/02/2026. Ước tính lượt tải tại Mỹ của Appfigures.',
    'A6':'Anthropic công bố Claude Opus 4.6 ngày 05/02/2026.',
    'A7':'Điều khoản ưu đãi Claude Team cho nhà khoa học, có hiệu lực ngày 27/08/2026, mục 1–5.',
    'A8':'Trang liên hệ của Anthropic dành cho tổ chức cần tư vấn triển khai.',
    'A9':'Anthropic và Accenture công bố hợp tác ngày 09/12/2025.',
    'A10':'Hội thảo triển khai Claude dành cho người phụ trách an toàn thông tin.',
    'A11':'Trang đăng ký bản tin hằng tháng dành cho lập trình viên.',
    'A12':'Mô tả công việc của nhân viên phụ trách khách hàng doanh nghiệp tại Tokyo.',
    'A13':'Bản cáo bạch của Anthropic ngày 11/11/2026: người dùng nội bộ giới thiệu trước, doanh thu doanh nghiệp và đội bán hàng trực tiếp.',
    'A14':'Nghiên cứu tình huống Money Forward do Anthropic công bố.',
    'A15':'Cannes Lions, MediaPost và Adweek, 26/06/2026. Giải Film Grand Prix trao cho hai phim trong chiến dịch của Claude.',
    'A18':'Trang webinar của Claude: buổi trực tuyến, bản ghi và mục bản tin cho lập trình viên.',
    'A19':'Claude Academy: khóa học miễn phí về Claude và AI do Anthropic cung cấp.',
    'A20':'Chương trình sinh viên của Claude: câu lạc bộ, đại sứ và khoản hỗ trợ 3.600 USD.',
    'A17':'Trang trợ giúp của OpenAI mô tả vị trí, nhãn và phạm vi hiển thị quảng cáo trong ChatGPT.',
    'A16':'Anthropic công bố cấu trúc công ty lợi ích công cộng, quỹ Long-Term Benefit Trust và chính sách mở rộng có trách nhiệm.',
    'V1':'Phim quảng cáo của Anthropic tại Super Bowl 2026. Lời thoại được dịch sang tiếng Việt.',
    'V2':'Đoạn phim minh họa cách dùng Claude Code.'
}
public_links={k:[v[0],public_sources[k],v[2]] for k,v in sources.items()}
(dist/'content.js').write_text(''.join('const '+k+' = '+json.dumps(v,ensure_ascii=False,indent=2)+';\n' for k,v in [('slides',public_slides),('sources',public_links),('charts',charts),('filmCues',film_cues)]))
html='''<h1>Chính sách xúc tiến hỗn hợp của Anthropic đối với Claude</h1><p>24 trang · 33 phút trình bày và 2 phút hỏi đáp. Hai trang phụ lục dùng khi cần. Mỗi lần bấm → chuyển sang một ý. Phần trong ngoặc vuông là chỉ dẫn cho người nói.</p><button onclick="window.print()">In kịch bản</button><nav><ol>'''
html+=''.join(f'<li><a href="#{i}">{s["title"]}</a></li>' for i,s in enumerate(slides,1))+'</ol></nav>'
for i,s in enumerate(slides,1):
    html+=f'<section id="{i}"><small>{i:02} · {s["section"]} · {s["time"]}</small><h2>{s["title"]}</h2>'
    for j,(label,beat) in enumerate(zip(s['labels'],s['beats'],strict=True)):
        html+=f'<article><h3>{"Bấm →" if j else "Mở trang"} · {label}</h3><p>{escape(beat)}</p></article>'
    html+='<aside>'+escape(s['tip'])+'</aside><p>'
    for key in (s['refs'] or sources):
        name,desc,urls=sources[key]
        html+=(f'<a href="{urls[0]}">{name}</a>' if urls else name)+' · '
    html+='</p></section>'
html+='<h2>Lời thoại phim mở đầu</h2>'
for start,_,who,line in film_cues:
    html+=f'<p><small>00:{int(start):02} · {who}</small> {escape(line)}</p>'
html+='<h2>Nguồn và phạm vi sử dụng</h2>'
for key,(name,desc,urls) in sources.items():
    html+=f'<article><h3>{name}</h3><p>{escape(desc)}</p>'+''.join(f'<a href="{u}">Tài liệu {i}</a> ' for i,u in enumerate(urls,1))+'</article>'
# Câu hỏi dự kiến chỉ nằm trong kịch bản riêng của người trình bày.
html+='<h2 id="hoi-dap">Câu hỏi dự kiến</h2>'
for line in (root/'06-cau-hoi-du-kien.md').read_text(encoding='utf-8').split('\n')[2:]:
    line=line.strip()
    if not line or line.startswith('Dùng cho') or line.startswith('Nguyên tắc'):continue
    link=lambda t:re.sub(r'\[([^]]+)\]\([^)]+\)',r'\1',t)
    if line.startswith('## '):html+=f'<h3>{escape(line[3:])}</h3>'
    elif m:=re.fullmatch(r'\*\*(.+)\*\*',line):html+=f'<p><b>{escape(m[1])}</b></p>'
    elif m:=re.fullmatch(r'\*(.+)\*',line):html+=f'<p><small>{escape(m[1])}</small></p>'
    else:html+=f'<p>{escape(link(line).lstrip("- "))}</p>'
(root/'loi-thoai.html').write_text((root/'presenter.html').read_text().replace('%%SCRIPT%%',html))

# Bản dành cho người đọc chỉ chứa lời nói, không kèm chỉ dẫn sân khấu hay đáp án dự phòng.
def spoken(beat):
    return re.sub(r'\[[^\]]*\]', '', beat).strip()

reading = ['''<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Lời thoại · Claude và chính sách xúc tiến hỗn hợp của Anthropic</title>
<style>
*{box-sizing:border-box}body{margin:0 auto;max-width:52rem;padding:0 5vw 10vh;font:1.125rem/1.62 system-ui;color:#25251f;background:#f7f3e9}
header,section>div{display:flex;align-items:center;justify-content:space-between;gap:1em;flex-wrap:wrap}
header{position:sticky;top:0;background:#f7f3e9;padding:.85em 0;border-bottom:1px solid #c8c0af;font-size:1rem}
button,a{color:#973f2d;font:inherit;cursor:pointer;text-underline-offset:.2em}button{border:0;background:none;padding:0}
h1,h2{line-height:1.2;letter-spacing:-.03em}h1{font-size:clamp(2rem,5vw,3.2rem)}h2{font-size:1.65rem}
small{color:#65594b;font-weight:600}section,nav{scroll-margin-top:6rem}section{padding:2rem 0;border-top:1px solid #c8c0af}
nav{padding-bottom:1.5rem}li{margin:.45rem 0}p{white-space:pre-line}summary{cursor:pointer;color:#973f2d}
@media print{header,nav,section a{display:none}body{background:white;font-size:12pt;padding:0}section{break-inside:avoid}h2{break-after:avoid}}
</style><header><a href="index.html">Trình chiếu</a><a href="#muc-luc">Mục lục</a><button onclick="window.print()">In lời thoại</button></header>
<h1>Chính sách xúc tiến hỗn hợp của Anthropic đối với Claude</h1>
<nav id="muc-luc"><strong>Lời thoại theo từng trang</strong><ol>''']
reading.extend(f'<li><a href="#{i}">{escape(s["title"])}</a></li>' for i,s in enumerate(slides,1))
reading.append('</ol></nav>')
for i,s in enumerate(slides,1):
    reading.append(f'<section id="{i}"><div><small>{i:02} · {escape(s["section"])}</small><a href="index.html#{i}">Xem trang {i}</a></div><h2>{escape(s["title"])}</h2>')
    lines=[spoken(beat) for beat in s['beats']]
    if i==25:
        lines=['Các nguồn chính gồm bài giảng Tuần 14, tài liệu của Anthropic, khảo sát của Ipsos và số liệu Appfigures do TechCrunch đăng tải. Các tình huống tại UET là ví dụ giả định của nhóm.']
    if i==26:
        lines=lines[:2]+['Khảo sát và số lượt tải phản ánh hai khía cạnh khác nhau. Các số liệu này chưa cho biết riêng quảng cáo đã mang lại bao nhiêu lượt tải.']
    for j,line in enumerate(lines):
        if i==1 and j==1:
            reading.append('<details><summary>Lời thoại phim mở đầu bằng tiếng Việt</summary>')
            reading.extend(f'<p><small>00:{int(t):02} · {escape(who)}</small><br>{escape(words)}</p>' for t,_,who,words in film_cues)
            reading.append('</details>')
        if line:
            reading.append(f'<p>{escape(line)}</p>')
    reading.append('</section>')
reading.append('</html>')
(dist/'loi-thoai.html').write_text('\n'.join(reading))

# Tạo lại bản web công khai cho GitHub Pages.
import runpy
runpy.run_path(str(root/'build_site.py'))
