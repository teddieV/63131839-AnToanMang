# 1. Tổng quan an toàn mạng

## Tam giác CIA

| | Nghĩa | Bị phá khi | Bảo vệ bằng |
|---|---|---|---|
| **C** Confidentiality | Chỉ người được phép mới đọc được | Nghe lén, lộ mật khẩu Telnet | Mã hóa, phân quyền |
| **I** Integrity | Dữ liệu không bị sửa lén | Sửa gói tin, sửa file | Băm, chữ ký số |
| **A** Availability | Cần là dùng được | SYN Flood, DDoS | Dự phòng, giới hạn tốc độ |

## Hai kiểu tấn công

- **Bị động:** chỉ nghe hoặc quan sát, khó phát hiện. Ví dụ bắt gói Telnet.
- **Chủ động:** tác động vào hệ thống. Ví dụ SYN Flood, khai thác lỗ hổng, sửa gói tin.

## Chuỗi tấn công

Trinh sát → quét → khai thác → leo quyền, giữ chỗ → xóa dấu vết.

Phòng thủ chặn được ở bất kỳ khâu nào thì chuỗi đứt ở đó. Vì vậy người ta xếp nhiều lớp: vá lỗi, firewall, DMZ, IDS/IPS, sao lưu.

## Mã độc

| Loại | Đặc điểm |
|---|---|
| Virus | Bám vào file, cần người chạy file |
| Worm | Tự lan qua mạng |
| Trojan | Giả làm phần mềm bình thường |
| Ransomware | Mã hóa dữ liệu để đòi tiền |
| Rootkit | Ẩn mình trong hệ thống |

Lab: [Wireshark, Nmap](../labs/01-wireshark-nmap)
