# Chính sách xúc tiến hỗn hợp của Anthropic đối với Claude

Bài trình bày gồm 24 trang chính (trong đó 3 trang trắc nghiệm, 21–23) trong khoảng 33 phút và hai trang phụ lục. Dành thêm 2 phút để trả lời câu hỏi.

## Mở bài trình chiếu

Trong thư mục dự án, chạy lệnh sau với Python 3.8 trở lên.

```sh
python3 serve.py
```

Trên Windows có thể thay `python3` bằng `py`. Nếu đã có npm, có thể chạy `npm start`.

Mở [bài trình chiếu](http://127.0.0.1:8000/) và [kịch bản để đọc hoặc in](http://127.0.0.1:8000/loi-thoai.html). Nhấn Ctrl+C trong cửa sổ dòng lệnh để dừng máy chủ.

## Điều khiển

- Dùng ← và → (hoặc ↑ ↓, hay cuộn chuột) để lùi hoặc tiến từng ý. Nhấn R để về đầu trang hiện tại.
- Nhấn N trên máy trình bày để mở cửa sổ riêng. Dùng chế độ mở rộng màn hình, chuyển cửa sổ này sang màn hình cá nhân rồi mới nhấn “Hiện lời thoại”. Nhấn Esc để ẩn. Dùng F ở cửa sổ trình chiếu để bật hoặc tắt toàn màn hình.
- Bấm tên UET hoặc Anthropic ở góc trên bên trái, hoặc nhấn M để mở mục lục. Mở trang 25 để tra cứu tài liệu tham khảo.
- Ở trang 1, bấm → sau lời chào để phát phim trong khung trình chiếu với âm lượng trình phát 100%. Nếu trình duyệt chặn tự phát, bấm “Phát có tiếng”. Phụ đề thoại tiếng Việt chạy theo phim. Phim cần Internet. Nhấn Esc hoặc dấu × để về trang chiếu. Bản dịch đầy đủ có trong mục Lời thoại, trang 1.
- Ở trang 21–23, bấm → lần đầu để Claude nhảy vào đáp án đúng và hiện giải thích. Ở cuối trang 24, bấm Claude để trở về đầu hoặc nhấn → để xem nguồn và phép tính. Câu hỏi dự phòng chỉ có ở phần riêng, trang 26.

## Chia sẻ với lớp

Bản công khai có liên kết lời thoại trong mục lục và phím N để mở phần nói theo từng trang. Tệp `dist/loi-thoai.html` chỉ chứa lời nói và phụ đề phim. Chỉ chia sẻ thư mục `dist`. Thư mục `content` chứa kịch bản và ghi chú của nhóm. Máy chủ `serve.py` chỉ chạy trên máy cá nhân và cung cấp thêm kịch bản qua đường dẫn cục bộ. Cửa sổ riêng giúp tránh chiếu nhầm, không phải mật khẩu.

## Cập nhật

Chỉnh lời thoại trong `content/01-bai-trinh-bay.md`, tư liệu trong `content/02-tu-lieu.md`, số liệu trong `content/03-du-lieu.csv`, phụ đề trong `content/05-loi-phim.json`. Câu hỏi dự kiến và gợi ý trả lời nằm trong `content/06-cau-hoi-du-kien.md`, được đưa vào cuối kịch bản riêng của người trình bày, không có trong bản công khai. Chạy `python3 content/build.py` với Python 3.10 trở lên để tạo lại `dist/content.js`, `dist/loi-thoai.html` và `content/loi-thoai.html`. Khi thay đổi số đoạn, cập nhật số đoạn cho từng ý trong `specs` và kiểm tra điểm dừng tương ứng trong `dist/deck.js`.

Các trang web, ảnh chụp và phim gốc giữ ngôn ngữ của đơn vị phát hành. Lời dẫn, phần diễn giải, biểu đồ và thảo luận dùng tiếng Việt.

## Bản web công khai (GitHub Pages)

Thư mục `docs` là bản trình chiếu dành cho người xem: chỉ có trang chiếu, mục lục và tài liệu tham khảo. Không có lời thoại, kịch bản người trình bày hay câu hỏi dự kiến, và phím N không làm gì. Phim mở đầu vẫn có phụ đề tiếng Việt.

`python3 content/build.py` tự tạo lại `docs` qua `content/build_site.py`, nên không sửa tay trong `docs`. Để bật trang: đẩy nhánh `main` lên GitHub, vào Settings → Pages, chọn Deploy from a branch, nhánh `main`, thư mục `/docs`. Trang sẽ có địa chỉ dạng `https://<tên-tài-khoản>.github.io/marketing-anthropic/`.

## Đăng bản nháp cho nhóm nhận xét

Chạy `py content/build.py` rồi `py content/stage_artifact.py` để tạo thư mục `.artifact` (không đưa vào git). Thư mục này giống `dist` nhưng bỏ ảnh không dùng, thêm nhãn "Bản nháp · cập nhật" và vá phần phim nhúng không chạy được trong khung bảo mật. Sau đó đăng lại các tệp trong `.artifact` lên trang đã có, giữ nguyên liên kết. Nhắc Claude "đăng lại bản nháp" là đủ.
