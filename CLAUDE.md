# Ghi chú cho Claude Code

Repo lưu trữ môn An toàn mạng (NEC355) của Trần Văn Việt Anh. Đây là tài liệu học, không phải ứng dụng: không có bước build hay test.

## Cấu trúc

- `labs/NN-ten/`: mỗi chương một thư mục, gồm `README.md`, `hinh/`, `cau-hinh/`, `gns3/`.
- `kien-thuc/`: lý thuyết tóm tắt. `docs/index.html`: trang ôn tập, một file.
- `docs/hinh/`: ảnh của README, do `docs/hinh/nguon/tao-hinh.mjs` tạo ra.

## Quy tắc

- Viết tiếng Việt, câu ngắn, nói thẳng. Không chơi chữ, không cố dí dỏm.
- Chỉ ghi kết quả có ảnh hoặc file chứng minh. Chưa thử thì ghi là chưa thử.
- README theo hướng "hộ chiếu của gói tin": nền xanh đậm `#14352c`, giấy `#eaf4ee`, phông Barlow Condensed, mỗi chương một con dấu. Giữ nguyên hướng này.
- Đổi chữ trong ảnh thì sửa `tao-hinh.mjs` rồi chạy lại (lệnh ghi ở đầu file).
- Làm xong một mục trong `CAN-KIEM-LAI.md`: đánh `[x]`, sửa README của chương đó, rồi chạy lại `tao-hinh.mjs` vì số mục trên thẻ được đếm từ file này.

## Không đưa lên repo

- Slide, giáo trình, đề thi, sơ đồ cắt từ sách, file báo cáo Word gốc.
- Khóa `.pem`, file `.pcap`, image Cisco, máy ảo.
- Email cá nhân và điểm số.
