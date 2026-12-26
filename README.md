<p align="center">
  <img src="docs/hinh/bia-dong.webp" width="100%" alt="An toàn mạng. Gói thứ nhất từ Internet qua cửa DMZ và được đóng dấu PERMIT. Gói thứ hai đi vòng dưới cửa DMZ tới cửa INSIDE, bị đóng dấu DENY và bật lại">
</p>

# An toàn mạng (NEC355)

8 chương thực hành, học kỳ 1 năm học 2026–2027. Trần Văn Việt Anh, 63CNTT, Trường Đại học Nha Trang.

*Network Security coursework: ACL, NAT, VLAN, DMZ with Cisco and pfSense, iptables, Nmap, Wireshark, basic cryptography. In Vietnamese.*

## Sổ mạng: bấm nút, xem gói tin đi hay bị chặn

<p align="center">
  <a href="https://teddiev.github.io/63131839-AnToanMang/"><img src="docs/hinh/so-mang.webp" width="100%" alt="Quay trang Sổ mạng: gói tin chạy trên sơ đồ DMZ và pfSense, trang báo đi được hoặc bị chặn"></a>
</p>

<p align="center"><a href="https://teddiev.github.io/63131839-AnToanMang/"><b>Mở Sổ mạng →</b></a><br><sub>9 bước từ một máy tới mạng có DMZ, IDS và VPN. Sơ đồ đã đơn giản hóa, tên cổng có thể khác lab.</sub></p>

## Đã mã hóa AES mà vẫn lộ họa tiết

<p align="center">
  <a href="labs/05-mat-ma"><img src="docs/hinh/ecb-cbc.png" width="100%" alt="Ảnh gốc, mã hóa AES chế độ ECB còn lộ họa tiết, chế độ CBC thành nhiễu"></a>
</p>

<p align="center">ECB mã hóa các khối giống nhau thành kết quả giống nhau, CBC thì không.</p>

## Tám chương

<p align="center">
  <a href="labs/03-dmz-pfsense"><img src="docs/hinh/chuong-3.png" width="49%" alt="Chương 3. DMZ, pfSense: ba vùng mạng, hai loại firewall"></a>
  <a href="labs/05-mat-ma"><img src="docs/hinh/chuong-5.png" width="49%" alt="Chương 5. Mật mã: Caesar, AES, RSA, chữ ký số"></a>
</p>
<p align="center">
  <a href="labs/01-wireshark-nmap"><img src="docs/hinh/chuong-1.png" width="32%" alt="Chương 1. Wireshark, Nmap: bắt gói, SYN Flood, quét lỗ hổng"></a>
  <a href="labs/02-firewall-acl-iptables"><img src="docs/hinh/chuong-2.png" width="32%" alt="Chương 2. Firewall, ACL, iptables: từ router Cisco đến Ubuntu"></a>
  <a href="labs/04-nat-dmz-cisco"><img src="docs/hinh/chuong-4.png" width="32%" alt="Chương 4. NAT, DMZ trên Cisco: Static, Dynamic, PAT"></a>
<br>
  <a href="labs/06-acl-gns3"><img src="docs/hinh/chuong-6.png" width="32%" alt="Chương 6. ACL nhiều phòng ban: chặn một mạng, một máy, một dịch vụ"></a>
  <a href="labs/07-nat-gns3"><img src="docs/hinh/chuong-7.png" width="32%" alt="Chương 7. NAT: ba kiểu NAT, một topology"></a>
  <a href="labs/08-vlan-gns3"><img src="docs/hinh/chuong-8.png" width="32%" alt="Chương 8. VLAN: router on a stick, Layer 3, VTP"></a>
</p>

<details>
<summary>Xem dạng bảng, có ghi công cụ</summary>

| Chương | Nội dung | Công cụ |
|---|---|---|
| [1. Wireshark, Nmap](labs/01-wireshark-nmap) | Mạng Host-Only, bắt gói Telnet, SYN Flood, quét lỗ hổng | Kali, Metasploitable2 |
| [2. Firewall, ACL, iptables](labs/02-firewall-acl-iptables) | Lọc gói trên Cisco, Standard ACL, Ubuntu làm router và firewall | Packet Tracer, GNS3, VirtualBox |
| [3. DMZ, pfSense](labs/03-dmz-pfsense) | DMZ bằng ACL, cài pfSense, DMZ bằng pfSense | GNS3, pfSense CE 2.9.0 |
| [4. NAT, DMZ trên Cisco](labs/04-nat-dmz-cisco) | Static, Dynamic, PAT; DMZ ba cổng | GNS3, Packet Tracer |
| [5. Mật mã](labs/05-mat-ma) | Caesar, AES (ECB và CBC), RSA, chữ ký số, SHA-256 | Python, OpenSSL |
| [6. ACL nhiều phòng ban](labs/06-acl-gns3) | Chặn một mạng, một máy, một dịch vụ | GNS3 |
| [7. NAT](labs/07-nat-gns3) | Ba kiểu NAT trên cùng một topology | GNS3 |
| [8. VLAN](labs/08-vlan-gns3) | VLAN, router on a stick, switch Layer 3 với VTP | GNS3 |

</details>

## Ba điều rút ra

<p align="center">
  <img src="docs/hinh/rut-ra.png" width="100%" alt="Ba điều rút ra. ACL không nhớ kết nối: gói đi ra được, gói trả lời bị chặn. Thứ tự luật quyết định: ACL, iptables, pfSense đều dừng ở luật khớp đầu tiên. Sai chế độ vẫn lộ: cùng là AES, ảnh mã hóa bằng ECB còn nhìn ra họa tiết.">
</p>

## Lý thuyết tóm tắt

[Tổng quan](kien-thuc/01-tong-quan.md) · [Firewall, ACL](kien-thuc/02-firewall-acl.md) · [IDS, IPS](kien-thuc/03-ids-ips.md) · [NAT, VLAN, DMZ](kien-thuc/04-nat-vlan-dmz.md) · [Mật mã](kien-thuc/05-mat-ma.md) · [**Tra cứu lệnh**](kien-thuc/tra-cuu-lenh.md)

<details>
<summary><b>Mở lại các lab</b></summary>

- `.pkt`: mở bằng Cisco Packet Tracer 8.x.
- `.gns3`: chỉ có sơ đồ, **không kèm cấu hình và image**. Cần tự có image Cisco c7200, IOU L2 và máy ảo tương ứng, rồi dán cấu hình trong thư mục `cau-hinh`. Đặt mỗi file `.gns3` vào một thư mục riêng trước khi mở.
- File `.cfg` được soạn lại từ báo cáo, chưa chạy lại nguyên file.
- Những chỗ chưa kiểm chứng: [CAN-KIEM-LAI.md](CAN-KIEM-LAI.md).

</details>

<details>
<summary><b>Nguồn</b></summary>

- Mai Cường Thọ, bài giảng và hướng dẫn thực hành học phần NEC355, Trường Đại học Nha Trang. Đề bài các lab và mã Caesar lấy từ đây.
- TiiLaZ, [loạt bài GNS3 và pfSense](https://tiilaz.com): Lab 2.2.1, 3.0, 3.1, 3.2, 4.1.
- Huỳnh Nguyên Chính (2013), *Giáo trình Mạng máy tính nâng cao*: đề bài chương 6, 7, 8.

Slide, giáo trình và đề thi không đưa vào repo vì thuộc về tác giả. Nội dung được tổng hợp lại từ báo cáo của mình với sự hỗ trợ của Claude.

</details>

Các phép quét và tấn công chỉ chạy trong mạng ảo cô lập, trên máy cố ý có lỗ hổng. Không dùng với hệ thống chưa được phép.

<p align="center">
  <img src="docs/hinh/chan-trang.png" width="100%" alt="Dòng mã hộ chiếu khép lại hành trình 8 chương">
</p>
