<p align="center">
  <img src="docs/hinh/bia.png" width="100%" alt="Bìa kiểu hộ chiếu: gói tin từ 192.168.122.33 tới 172.16.1.200, cổng TCP 80. Vào DMZ được PERMIT, vào INSIDE bị DENY theo ACL 101">
</p>

# An toàn mạng (NEC355)

Ghi chú và 8 chương thực hành môn An toàn mạng, học kỳ 1 năm học 2026–2027.
Trần Văn Việt Anh, 63CNTT, Khoa Công nghệ Thông tin, Trường Đại học Nha Trang.

*Coursework from a Network Security class: ACLs, NAT, VLANs, DMZ with Cisco and pfSense, iptables, Nmap, Wireshark and basic cryptography. Written in Vietnamese, with configs and GNS3 / Packet Tracer files.*

## Bài thực hành

Bấm vào thẻ để mở chương.

<p align="center">
  <a href="labs/01-wireshark-nmap"><img src="docs/hinh/chuong-1.png" width="400" alt="Chương 1. Wireshark, Nmap: bắt gói, SYN Flood, quét lỗ hổng"></a>
  <a href="labs/02-firewall-acl-iptables"><img src="docs/hinh/chuong-2.png" width="400" alt="Chương 2. Firewall, ACL, iptables: từ router Cisco đến Ubuntu"></a>
  <a href="labs/03-dmz-pfsense"><img src="docs/hinh/chuong-3.png" width="400" alt="Chương 3. DMZ, pfSense: ba vùng mạng, hai loại firewall"></a>
  <a href="labs/04-nat-dmz-cisco"><img src="docs/hinh/chuong-4.png" width="400" alt="Chương 4. NAT, DMZ trên Cisco: Static, Dynamic, PAT"></a>
  <a href="labs/05-mat-ma"><img src="docs/hinh/chuong-5.png" width="400" alt="Chương 5. Mật mã: Caesar, AES, RSA, chữ ký số"></a>
  <a href="labs/06-acl-gns3"><img src="docs/hinh/chuong-6.png" width="400" alt="Chương 6. ACL nhiều phòng ban: chặn một mạng, một máy, một dịch vụ"></a>
  <a href="labs/07-nat-gns3"><img src="docs/hinh/chuong-7.png" width="400" alt="Chương 7. NAT: ba kiểu NAT, một topology"></a>
  <a href="labs/08-vlan-gns3"><img src="docs/hinh/chuong-8.png" width="400" alt="Chương 8. VLAN: router on a stick, Layer 3, VTP"></a>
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

## Lý thuyết tóm tắt

[Tổng quan](kien-thuc/01-tong-quan.md) · [Firewall, ACL](kien-thuc/02-firewall-acl.md) · [IDS, IPS](kien-thuc/03-ids-ips.md) · [NAT, VLAN, DMZ](kien-thuc/04-nat-vlan-dmz.md) · [Mật mã](kien-thuc/05-mat-ma.md) · [**Tra cứu lệnh**](kien-thuc/tra-cuu-lenh.md)

**Sổ mạng** trong [`docs/index.html`](docs/index.html) là trang ôn tập tương tác: 9 bước từ một máy tới mạng có DMZ, IDS và VPN, bấm nút để xem gói tin đi hay bị chặn. Tải về rồi mở bằng trình duyệt. Sơ đồ trong trang đã đơn giản hóa, tên cổng có thể khác lab.

## Ba điều rút ra

1. **ACL không nhớ kết nối.** Ở Lab 3.0, gói đi ra được nhưng gói trả lời bị chặn. Cùng topology đó, pfSense chạy ngay vì nó là firewall stateful.
2. **Thứ tự luật quyết định kết quả.** ACL, iptables và pfSense đều dừng ở luật khớp đầu tiên.
3. **Mã hóa mạnh vẫn lộ nếu chọn sai chế độ.** Cùng là AES, ảnh mã hóa bằng ECB vẫn nhìn ra họa tiết.

![Ảnh gốc, mã hóa ECB, mã hóa CBC](labs/05-mat-ma/hinh/2-ecb-cbc.png)

## Mở lại các lab

- `.pkt`: mở bằng Cisco Packet Tracer 8.x.
- `.gns3`: chỉ có sơ đồ, **không kèm cấu hình và image**. Cần tự có image Cisco c7200, IOU L2 và máy ảo tương ứng, rồi dán cấu hình trong thư mục `cau-hinh`. Đặt mỗi file `.gns3` vào một thư mục riêng trước khi mở.
- File `.cfg` được soạn lại từ báo cáo, chưa chạy lại nguyên file.

<p align="center">
  <a href="CAN-KIEM-LAI.md"><img src="docs/hinh/kiem-lai.png" width="804" alt="Những chỗ cần kiểm lại: một số lab có kết quả chưa khớp hoặc chưa có ảnh kiểm chứng"></a>
</p>

## Lưu ý

Các phép quét và tấn công chỉ chạy trong mạng ảo cô lập, trên máy cố ý có lỗ hổng. Không dùng với hệ thống chưa được phép.

## Nguồn

- Mai Cường Thọ, bài giảng và hướng dẫn thực hành học phần NEC355, Trường Đại học Nha Trang. Đề bài các lab và mã Caesar lấy từ đây.
- TiiLaZ, [loạt bài GNS3 và pfSense](https://tiilaz.com): Lab 2.2.1, 3.0, 3.1, 3.2, 4.1.
- Huỳnh Nguyên Chính (2013), *Giáo trình Mạng máy tính nâng cao*: đề bài chương 6, 7, 8.

Slide, giáo trình và đề thi không đưa vào repo vì thuộc về tác giả. Nội dung được tổng hợp lại từ báo cáo của mình với sự hỗ trợ của Claude.
