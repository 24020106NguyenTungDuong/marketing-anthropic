# Claude · Chiến lược xúc tiến hỗn hợp của Anthropic

Website trình chiếu 15 slide, có lời thoại theo từng ý, nhân vật Claude, biểu đồ và video minh họa. Mã nguồn HTML, CSS, JavaScript và tài nguyên cục bộ nằm trong [dist](dist/). Có thể sửa trực tiếp các tệp này. Không cần build, cài thư viện, tạo tệp .env hay nhập khóa API.

## Mở ngay

Mở [dist/index.html](dist/index.html) bằng Chrome, Edge hoặc Safari để xem slide. Mở [dist/loi-thoai.html](dist/loi-thoai.html) để đọc và in kịch bản. Để trình chiếu với video YouTube, nên dùng máy chủ cục bộ theo hướng dẫn bên dưới.

## Chạy trên máy cá nhân

1. Mở Terminal hoặc PowerShell trong thư mục `claude-marketing`, nơi có `readme.md` và thư mục `dist`. Nếu đang ở thư mục cha `marketing`, chạy `cd claude-marketing`.
2. Kiểm tra Python bằng `python3 --version` trên macOS/Linux hoặc `py -3 --version` trên Windows. Nếu chưa có, cài [Python 3](https://www.python.org/downloads/) phiên bản 3.8 trở lên và mở lại Terminal.
3. Chọn **một** lệnh dưới đây và giữ cửa sổ Terminal mở trong lúc trình chiếu.

**macOS hoặc Linux**

```sh
python3 -m http.server --bind 127.0.0.1 --directory dist 8000
```

**Windows PowerShell**

```powershell
py -3 -m http.server --bind 127.0.0.1 --directory dist 8000
```

**Nếu máy đã có npm và lệnh python3**, có thể dùng `npm start` hoặc `npm run dev` thay cho lệnh trên. Cả hai đều gọi máy chủ Python. Bỏ qua bước npm install.

4. Trong trình duyệt, mở [bài trình chiếu](http://127.0.0.1:8000/) hoặc [lời thoại](http://127.0.0.1:8000/loi-thoai.html). Có thể mở thẳng [slide 5](http://127.0.0.1:8000/#5) bằng cách thêm số trang sau dấu #.
5. Dừng máy chủ bằng **Ctrl + C** trong Terminal. Trên macOS cũng dùng Ctrl + C.

Máy chủ chỉ chạy trên máy hiện tại. Nếu cổng 8000 đang bận, đổi 8000 thành 8080 trong lệnh Python và địa chỉ trình duyệt. Sau khi sửa mã, tải lại trang bằng Cmd + Shift + R trên macOS hoặc Ctrl + Shift + R trên Windows/Linux.

## Khi thuyết trình

| Thao tác | Kết quả |
| --- | --- |
| → / ← | Chuyển từng ý và chuyển slide khi đến cuối hoặc đầu trang |
| Bấm Claude | Sang ý kế tiếp, hoặc trở về đầu ở trang cuối |
| R | Quay lại ý đầu của slide hiện tại |
| N | Xem lời thoại của slide, có đánh dấu ý đang trình bày |
| F | Bật hoặc tắt toàn màn hình |
| Bấm số trang | Mở mục lục |
| Esc | Đóng hộp thoại |

Dùng màn hình ngang. Trước giờ trình bày, thử mục lục, bấm qua ba mốc ở slide 5 và mở video demo ở slide 10.

## Tài nguyên và kết nối mạng

- Slide, lời thoại, ảnh, nhân vật Claude và video demo Claude Code ở slide 10 nằm trong dự án. Giữ nguyên đường dẫn tương đối trong `dist/media/` khi chuyển máy.
- Video nhúng YouTube ở slide 4, 6 và 8 cùng các liên kết nguồn bên ngoài cần Internet. Nếu video không phát, kiểm tra kết nối và mở liên kết gốc trong chú thích hoặc danh sách nguồn.
- Nếu mang sang máy khác, sao chép cả thư mục `dist/` cùng `package.json`, `readme.md`, `design.md` và `agent.md`. Không cần cấu hình triển khai trong `.openai/` hoặc lịch sử Git để chạy cục bộ.

## Chỉnh sửa và tái sử dụng

| Tệp | Nội dung |
| --- | --- |
| [dist/index.html](dist/index.html) | Khung trình chiếu, điều hướng và hộp thoại |
| [dist/content.js](dist/content.js) | Tiêu đề, lời dẫn, từng đoạn lời thoại và danh sách nguồn |
| [dist/deck.js](dist/deck.js) | Bảng, nhãn, số liệu biểu đồ, chuyển ý và phát video |
| [dist/deck.css](dist/deck.css) | Bố cục, màu sắc, phông chữ và hiệu ứng |
| [dist/art.js](dist/art.js) | Chuyển động, điểm đáp và cử chỉ của Claude |
| [dist/loi-thoai.html](dist/loi-thoai.html) | Bản in độc lập, cần cập nhật khi sửa lời thoại |
| [design.md](design.md) và [agent.md](agent.md) | Quy tắc thiết kế và hướng dẫn dựng lại cho chủ đề mới |
