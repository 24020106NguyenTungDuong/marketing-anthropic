"""Chuẩn bị bản đăng web cho nhóm nhận xét: chép dist sang .artifact và vá phần không chạy được trong khung bảo mật."""
import re, shutil
from datetime import datetime
from pathlib import Path

root = Path(__file__).resolve().parent.parent
src, out = root / 'dist', root / '.artifact'
if out.exists():
    shutil.rmtree(out)
shutil.copytree(src, out)

stamp = datetime.now().strftime('%d/%m %H:%M')
META = ('<meta name="claude:search" content="Bài trình bày tiếng Việt về chính sách xúc tiến hỗn hợp của Anthropic đối với Claude, '
        'gồm 24 trang chính, ba câu trắc nghiệm và lời thoại đi kèm. Người xem bấm mũi tên để chuyển từng ý, mở mục lục để nhảy trang và đọc lời thoại. '
        'Giao diện nền sáng kiểu dòng lệnh với nhân vật Claude nhảy theo từng ý. Đây là bản nháp để nhóm nhận xét.">')

def patch(path, fn):
    text = path.read_text(encoding='utf-8')
    new = fn(text)
    assert new != text, path
    path.write_text(new, encoding='utf-8')

def index(t):
    t = re.sub(r'(<title>[^<]*</title>)', r'\1' + META, t, count=1)
    t = t.replace('<script src="content.js', '<script>window.EMBED_BLOCKED=true</script><script src="content.js', 1)
    badge = ('<style>#draftBadge{position:fixed;right:10px;bottom:6px;z-index:5;font:600 11px system-ui;color:#58564c;'
             'background:#fff9;padding:3px 8px;border-radius:99px;pointer-events:none}</style>'
             f'<div id="draftBadge">Bản nháp · cập nhật {stamp}</div>')
    return t.replace('</body>', badge + '</body>')

def deck(t):
    t = t.replace("if(!navigator.onLine)return transcript();", "if(!navigator.onLine||window.EMBED_BLOCKED)return transcript();", 1)
    t = t.replace("pos===0&&currentBeat===1&&navigator.onLine", "pos===0&&currentBeat===1&&navigator.onLine&&!window.EMBED_BLOCKED", 1)
    t = t.replace("show('Lời thoại phim · Bản dịch tiếng Việt',lines);",
        "show('Lời thoại phim · Bản dịch tiếng Việt',lines+(window.EMBED_BLOCKED?'<p>Khung trình chiếu này không phát được phim nhúng. <a href=\"'+sources.V1[2][1]+'\" target=\"_blank\" rel=\"noopener\">Xem phim gốc ↗</a></p>':''));", 1)
    return t

def speech(t):
    return re.sub(r'(<title>[^<]*</title>)', r'\1' + META.replace('Bài trình bày', 'Lời thoại của bài trình bày'), t, count=1)

# Chỉ đăng ảnh mà bài thực sự dùng.
code = ''.join((out / n).read_text(encoding='utf-8') for n in ('index.html', 'deck.js', 'art.js', 'content.js', 'loi-thoai.html', 'deck.css'))
for f in (out / 'media').iterdir():
    if f.name not in code:
        f.unlink()
patch(out / 'index.html', index)
patch(out / 'deck.js', deck)
patch(out / 'loi-thoai.html', speech)
print('OK', out, stamp)
