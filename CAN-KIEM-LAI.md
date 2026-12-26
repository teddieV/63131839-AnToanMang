# Những chỗ cần kiểm lại

Danh sách này có được khi đối chiếu ảnh chụp với kết luận trong báo cáo. Sửa xong mục nào thì đánh dấu mục đó.

## Kết quả chưa khớp

- [ ] **Lab 3.0:** PC1 ping PC3 bị timeout sau khi gắn ACL, do ACL 101 chặn gói trả lời. [Chi tiết](labs/03-dmz-pfsense#lab-30-dmz-bằng-acl-trên-router-cisco)
- [ ] **Lab 4.2:** `nslookup` bị timeout nhưng báo cáo ghi thành công. [Chi tiết](labs/04-nat-dmz-cisco#lab-42-dmz-bằng-extended-acl-packet-tracer)
- [ ] **Lab 4.2:** LAN vào được DMZ và Internet dù ACL không mở chiều về. Chạy lại khi đã gắn đủ ba ACL.
- [ ] **Chương 7, ví dụ 1:** địa chỉ NAT trùng IP máy INTERNET. [Chi tiết](labs/07-nat-gns3#ví-dụ-1-static-nat)
- [ ] **Lab 1.1:** ảnh lệnh `hping3` dùng `-s` thay vì `-S`.

## Thiếu bằng chứng

- [ ] **Lab 3.2:** thử OUTSIDE → DMZ và DMZ → INSIDE qua pfSense.
- [ ] **Chương 6, ví dụ 3:** thử FTP bị chặn.

## Chưa làm hoặc chưa ghi lại

- [ ] Lab Snort.
- [ ] Mật mã: hiệu ứng thác đổ, PBKDF2, mã hóa lai, TLS và X.509.
