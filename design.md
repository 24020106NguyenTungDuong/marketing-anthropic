# Thiết kế website trình chiếu với Claude

Dùng cùng [agent.md](agent.md). Mở bản tham khảo ở [phiên hội thoại](https://claude-xuc-tien-hon-hop-minh-1213.purpleglint6.chatgpt.site/#3), [biểu đồ](https://claude-xuc-tien-hon-hop-minh-1213.purpleglint6.chatgpt.site/#5) và [bảng đo lường](https://claude-xuc-tien-hon-hop-minh-1213.purpleglint6.chatgpt.site/#12). Bấm → để xem từng ý.

## Nguyên tắc trình chiếu

Người nói quyết định nhịp. Mỗi lần bấm chuyển đúng một ý. Claude bay đến nơi khán giả cần nhìn, còn màu nhấn cho biết ý nào đang được nói đến. Khi người nói dừng lại, Claude vẫn có cử động nhỏ nhưng giữ nguyên vị trí. Chỉ phần gõ chữ được lặp tự do. Số liệu, kết luận và nội dung chính luôn đứng yên để người xem kịp đọc.

## Khung hình laptop

Ưu tiên màn ngang 16:9 và 16:10. Dùng chiều cao còn lại sau khi trừ đầu và chân trang. Giữ đủ chỗ cho trạng thái có nhiều chữ nhất ngay từ ý đầu.

```text
✳ Thương hiệu   |  TÊN PHẦN
claude ❯ Câu dẫn ngắn▍
Tiêu đề nêu một câu hỏi hoặc một nhận định
Một câu giải thích bối cảnh, đối tượng hoặc đơn vị đo.

    Nội dung chính                   Ảnh / phim / hội thoại
    hoặc một bảng hay biểu đồ sử dụng toàn chiều ngang

Nhận xét của nhóm     Điều có thể kết luận từ bằng chứng
─────────────────────────────────────────────────────────
Nguồn mở được                         Ý 2/3  ‹ 05/15 ›  ⛶  ☰
```

- Chừa lề ngang khoảng 3–5vw. Dùng flex theo cột, phần chính chiếm chiều cao còn lại. Căn giữa theo chiều dọc phần bằng chứng. Giữ thanh tiến độ mảnh sát đáy.
- Đặt câu dẫn sát đầu trang. Nếu đang thiếu chỗ, rút ngắn tiêu đề, chuyển giải thích sang lời thoại và giảm khoảng đệm trước khi giảm cỡ chữ.
- Chỉ thêm dòng nhận xét khi nó giúp người xem hiểu số liệu, giới hạn của bằng chứng hoặc câu hỏi tiếp theo. Tránh lặp lại tiêu đề.
- Không thêm menu website, nút đăng ký, vòng tròn sau lưng Claude hay trang trí che nội dung.

## Màu và chữ

| Vai trò | Giá trị |
|---|---|
| Nền giấy, chữ chính, chữ phụ | `#f7f3e9`, `#25251f`, `#58564c` |
| Nhấn, đường chia, nền phụ | `#a54832`, `#c8c0af`, `#eee6d9` |
| Nền đào, xanh nhạt, tím nhạt | `#f4e6da`, `#eaf0e8`, `#eeebf5` |
| Trang tối, chữ sáng, nhấn sáng | `#252923`, `#faf4e7`, `#f4ae87` |
| Thanh lệnh, chữ lệnh, dấu nhắc | `#202824`, `#f3f0e6`, `#efb58e` |
| Claude, mắt | `#d87050`, `#24231e` |

Dùng system-ui, Segoe UI, Roboto, sans-serif để hiển thị dấu tiếng Việt. Chỉ dùng ui-monospace cho dòng lệnh và hội thoại. Tiêu đề đậm 650, cao dòng 1,1, cỡ gợi ý `clamp(38px,min(5.75vw,8.8vh),95px)`. Lời dẫn 18–30 px, nội dung bảng 16–26 px, số chủ đạo 70–150 px. Dùng chữ số có chiều ngang cố định với `font-variant-numeric:tabular-nums`.

## Chọn bố cục theo nội dung

| Tình huống | Bố cục và cách dẫn mắt |
|---|---|
| Mở bài | Tên chủ đề lớn bên trái, Claude lớn bên phải. Một câu hỏi mở trong lời thoại. |
| Hướng dẫn | Bên trái là nhu cầu. Bên phải là cửa sổ terminal tối, mỗi lượt có lệnh và phản hồi. Claude ngồi gõ bên dòng mới. Ghi rõ nếu là mô phỏng. |
| Hoạt động thực tế | Dành khoảng nửa khung cho ảnh hoặc video có chú thích. Claude chuyển từ tên hoạt động tới chú thích phim. Khi đáp xuống, phát từ đầu và tắt tiếng. |
| So sánh | Dùng các thanh ngang cùng gốc và thang đo. Claude dừng ở đầu mút mỗi thanh rồi chuyển tới kết quả lớn. Giữ nhãn và đơn vị nhìn thấy được. |
| Hành trình | Ba hình cùng tỷ lệ, mỗi hình một động từ và một dòng giải thích. Làm sáng ô hiện tại, cập nhật nhận xét bên dưới. |
| Bảng | Đặt điểm đáp trong cột đầu từng hàng. Hàng đang nói có nền nhạt, vạch trái, chữ đậm. Đừng chỉ dựa vào màu. |
| Tài liệu | Lưới 3 × 2 trên laptop. Mỗi nhóm ghi rõ nguồn nổi bật, dữ kiện được hỗ trợ, slide liên quan và nút mở danh mục. |
| Kết | Claude lớn vẫy tay và lời cảm ơn. Bấm Claude để trở về đầu. |

## Kịch bản chuyển động

**Ví dụ minh họa nhịp kể.** Khi vào trang, hiện 112.000 và kỳ đo thứ nhất. Bấm → để hiện 148.000. Bấm → lần nữa để tô phần chênh lệch, hiện +32% và giải thích cách tính. Bấm ← phải ẩn kết luận và đưa Claude về thanh thứ hai. Thay toàn bộ số, tỷ lệ chiều dài và nguồn khi đổi bộ dữ liệu.

| Trạng thái | Chuyển động |
|---|---|
| Chờ | Nhún khoảng 1,5 px theo hệ tọa độ vẽ, chớp mắt mỗi 4,7 giây, vẫy tay ở cuối chu kỳ 6 giây. |
| Tương tác | Rê chuột lên Claude để chào trong 900 ms. Bấm để sang ý. Kéo quá 7 px sẽ chào và bỏ qua cú bấm. |
| Gõ máy | Hai tay đổi nhịp 6 lần/giây, laptop hiện trước bụng, nét chữ trên màn hình thay đổi theo tay. |
| Chỉ dẫn | Quay mặt theo hướng di chuyển, đưa tay về phía số liệu. Trên biểu đồ mẫu, quay sang trái ở kết quả cuối. |
| Bay | Lấy đà 12% thời gian, bay cung parabol đến 82%, nghiêng tối đa 12°, co chân, rồi nén và nảy nhẹ khi chạm đất. |
| Tiếp đất | Nén ở 87%, bật nhẹ ở 94%, về dáng chuẩn ở 100%. Hạt bụi pixel tan trong 340 ms. |
| Gõ chữ | Gõ 42 ms/ký tự, giữ 3.800 ms, xóa 24 ms/ký tự, nghỉ 300 ms. Chỉ lặp câu đang nói. |

Khoảng cách tâm hai điểm đáp là d pixel. Độ cao cung bằng min(100, 17 + 0,17d) px. Thời lượng bằng min(830, 475 + 0,24d) ms. Với tiến độ bay u từ 0 đến 1, độ nâng tỉ lệ với 4u(1−u). Nếu người nói bấm nhanh, bay tiếp từ vị trí đang hiển thị. Không xếp hàng các cú nhảy cũ.

Dùng một Claude bằng Canvas 2D với nền trong suốt. Tạo cảm giác chiều sâu bằng thay đổi tỷ lệ, xoay, đổ bóng nhỏ dưới chân và chuyển động tay chân độc lập. Dành ô 48–90 px ở phần nội dung, 34–72 px trong bảng, 125–250 px lúc kết. Khi bật giảm chuyển động, đặt ngay vào điểm đáp, hiện trọn câu và giữ nguyên quyền điều khiển bằng phím.

## Ảnh gốc có thể mang sang dự án mới

Ảnh PNG trong suốt 200 × 200 do người dùng cung cấp cho bài trình chiếu. Giữ nguyên cả vùng trống vì tọa độ cắt thân, tay và chân trong bộ vẽ dựa vào kích thước này. Xem cách trích ảnh trong [agent.md](agent.md).

<details>
<summary>Claude pixel · PNG mã hóa Base64</summary>

```base64
iVBORw0KGgoAAAANSUhEUgAAAMgAAADICAYAAACtWK6eAAAAAXNSR0IArs4c6QAAAERlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAAyKADAAQAAAABAAAAyAAAAACbWz2VAAAExklEQVR4Ae3cIW5bURAFULcKCCwMNDQM7BIKC7OEwiwlyygM7BIKCwMNAw3D2nQFGUsz+vZ9x1LY0/x/z+jKiRz/3c6LAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAIEVBT5tGfrl8fvfLa+feO3D0/OmO00z/ZwWSB4CnQIK0qlpVpyAgsStVKBOAQXp1DQrTkBB4lYqUKeAgnRqmhUnoCBxKxWoU0BBOjXNihNQkLiVCtQpcNM5bHLW8e2tNH5/e1s6dwmHEjNdgmvnPVxNQR6ff5dyPxz2u4f7fens1oeqmX58Pey+7e+2vt0lr381Bfm/nZfX08dLOnx85FJOlPK83+zpVHv3vJRcSffhb5CkbcrSLqAg7aQGJgkoSNI2ZWkXUJB2UgOTBBQkaZuytAsoSDupgUkCCpK0TVnaBRSkndTAJIHyF/y3fsDCr+Nr6QOzw92X3f37zzW8fv45lm5z60wrPwjiaj5JT/xXi2v5l5hSi0MP+RUrdLFi9QgoSI+jKaECChK6WLF6BBSkx9GUUAEFCV2sWD0CCtLjaEqogIKELlasHgEF6XE0JVRAQUIXK1aPgIL0OJoSKqAgoYsVq0dAQXocTQkVUJDQxYrVI6AgPY6mhAooSOhixeoRUJAeR1NCBRQkdLFi9QgoSI+jKaECChK6WLF6BBSkx9GUUIHyU00m8m/9pJSJTFvPXPkJJBP23kEmVM2MEVCQmFUKMiGgIBOqZsYIKEjMKgWZEFCQCVUzYwQUJGaVgkwIKMiEqpkxAgoSs0pBJgQUZELVzBgBBYlZpSATAgoyoWpmjICCxKxSkAkBBZlQNTNGQEFiVinIhICCTKiaGSOgIDGrFGRCQEEmVM2MEVCQmFUKMiGgIBOqZsYIKEjMKgWZELiZGDoxs/owgnMfBFGdW810zvWr1z5nZvU+nasJeAepOTm1qICCLLp4sWsCClJzcmpRAQVZdPFi1wQUpObk1KICCrLo4sWuCShIzcmpRQUUZNHFi10TUJCak1OLCijIoosXuyagIDUnpxYVUJBFFy92TUBBak5OLSqgIIsuXuyagILUnJxaVEBBFl282DUBBak5ObWogIIsunixawIKUnNyalGBuIJUv+e96L7FJkCAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQIECAAAECBAgQINAh8A/GXDkDKFidBQAAAABJRU5ErkJggg==
```

</details>
