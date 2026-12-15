"""Tạo bản web công khai trong docs/ cho GitHub Pages: chỉ có trang chiếu, không kèm lời thoại."""
import re, shutil
from pathlib import Path

root = Path(__file__).resolve().parent.parent
src, out = root / 'dist', root / 'docs'
if out.exists():
    shutil.rmtree(out)
# Không chép lời thoại. Ảnh và phim được lọc lại bên dưới.
shutil.copytree(src, out, ignore=shutil.ignore_patterns('loi-thoai.html', '.DS_Store'))

DESC = ('Bài trình chiếu tiếng Việt về chính sách xúc tiến hỗn hợp của Anthropic đối với Claude: '
        'quảng cáo, quan hệ công chúng, kích thích tiêu thụ, bán hàng cá nhân, marketing trực tiếp và trực tuyến.')

def patch(path, pairs):
    text = path.read_text(encoding='utf-8')
    for old, new in pairs:
        assert text.count(old) == 1, (path.name, old[:60])
        text = text.replace(old, new)
    path.write_text(text, encoding='utf-8')

patch(out / 'index.html', [
    ('<title>Marketing · UET</title>',
     '<title>Chính sách xúc tiến hỗn hợp của Anthropic đối với Claude</title>'
     f'<meta name="description" content="{DESC}">'
     '<meta property="og:title" content="Chính sách xúc tiến hỗn hợp của Anthropic đối với Claude">'
     f'<meta property="og:description" content="{DESC}">'),
    ('aria-label="Mục lục và lời thoại" title="Mục lục và lời thoại (M)"', 'aria-label="Mục lục" title="Mục lục (M)"'),
])
deck = (out / 'deck.js').read_text(encoding='utf-8')
# Bỏ toàn bộ phần cửa sổ người nói, chỉ giữ hàm đồng bộ rỗng mà syncBeat gọi tới.
start, end = deck.index("function openSpeech()"), deck.index("$('brand').onclick=")
(out / 'deck.js').write_text(deck[:start] + 'function syncPresenter(){}\n' + deck[end:], encoding='utf-8')
patch(out / 'deck.js', [
    # Mục lục không còn liên kết tới lời thoại.
    ("show('Mục lục',`<p><a target=\"_blank\" rel=\"noopener\" href=\"loi-thoai.html#${pos+1}\">Đọc lời thoại trang này</a></p>`+slides",
     "show('Mục lục',slides"),
    # Phím N không mở cửa sổ người nói.
    ("else if(key==='n'&&!e.repeat)openPresenter()", ''),
])

# Chỉ giữ ảnh và phim mà trang chiếu thực sự dùng.
code = ''.join((out / n).read_text(encoding='utf-8') for n in ('index.html', 'deck.js', 'art.js', 'content.js', 'deck.css'))
for f in (out / 'media').iterdir():
    if f.name not in code:
        f.unlink()
assert 'loi-thoai' not in code, 'Bản công khai còn liên kết tới lời thoại'
(out / '.nojekyll').write_text('')
print('OK', out)
