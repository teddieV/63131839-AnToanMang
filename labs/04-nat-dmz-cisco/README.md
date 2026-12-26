<p align="center">
  <img src="../../docs/hinh/trang-4.png" width="100%" alt="Chương 4: NAT và DMZ trên Cisco">
</p>

## Lab 4.1: Static NAT, Dynamic NAT, PAT (GNS3)

<p align="center">
  <img src="hinh/4.1-topology.png" width="720" alt="Topology Lab 4.1">
  <br><sub>Topology Lab 4.1</sub>
</p>

Bốn thuật ngữ:

| Tên | Trong lab này |
|---|---|
| Inside Local | IP thật bên trong, ví dụ `192.168.1.100` |
| Inside Global | IP public đại diện, ví dụ `203.0.113.2` |
| Outside Global | IP thật của máy bên ngoài, `203.0.113.200` |
| Outside Local | Máy ngoài nhìn từ bên trong, ở đây trùng Outside Global |

| Loại | Lệnh chính | Kết quả thấy trong bảng NAT |
|---|---|---|
| Static | `ip nat inside source static 192.168.1.100 203.0.113.2` | Server luôn ứng với `.2`, ngoài vào được |
| Dynamic | `ip nat inside source list 1 pool USER_POOL` | PC1 nhận `.3`, PC2 nhận `.2` từ pool |
| PAT | `ip nat inside source list 1 interface g1/0 overload` | Mọi máy dùng chung `203.0.113.1`, khác nhau ở số cổng |

<p align="center">
  <img src="hinh/4.1-static.png" width="720" alt="Bảng NAT khi dùng Static NAT">
  <br><sub>Bảng NAT khi dùng Static NAT</sub>
</p>

<p align="center">
  <img src="hinh/4.1-dynamic.png" width="720" alt="Dynamic NAT: mỗi PC một IP public">
  <br><sub>Dynamic NAT: mỗi PC một IP public</sub>
</p>

<p align="center">
  <img src="hinh/4.1-pat.png" width="720" alt="PAT: chung một IP public, phân biệt bằng cổng">
  <br><sub>PAT: chung một IP public, phân biệt bằng cổng</sub>
</p>

Phần cuối ghép Static NAT cho server với PAT cho người dùng, giống cách một văn phòng nhỏ thường làm. Xem [cấu hình R3](cau-hinh/lab-4.1-R3.cfg) và [project GNS3](gns3/lab-4.1-nat.gns3).

> [!TIP]
> **Dễ sai:** quên `ip nat inside` / `ip nat outside`; quên `access-list 1`. File cấu hình lưu trong project GNS3 bị thiếu đúng dòng `access-list 1` này, bản trong repo đã bổ sung theo báo cáo.

## Lab 4.2: DMZ bằng Extended ACL (Packet Tracer)

<p align="center">
  <img src="hinh/4.2-topology.png" width="720" alt="Topology Lab 4.2">
  <br><sub>Topology Lab 4.2</sub>
</p>

| Vùng | Mạng | Cổng router |
|---|---|---|
| LAN | `192.168.1.0/24` | G0/1 |
| DMZ: web `.10`, DNS `.11` | `10.10.10.0/24` | G0/2 |
| Internet | `203.0.113.0/24` | G0/0 |

<p align="center">
  <img src="hinh/4.2-acl.png" width="485" alt="Ba named ACL, mỗi ACL gắn chiều in ở một cổng">
  <br><sub>Ba named ACL, mỗi ACL gắn chiều in ở một cổng</sub>
</p>

| Thử | Kết quả trong ảnh |
|---|---|
| Internet → web DMZ | Được |
| Internet → ping DMZ, LAN | Bị chặn |
| DMZ → LAN | Bị chặn |
| LAN → web DMZ, LAN → Internet | Được |
| Internet → DNS (`nslookup`) | **Timeout** |

<p align="center">
  <img src="hinh/4.2-web.png" width="663" alt="PC ngoài Internet mở được web trong DMZ">
  <br><sub>PC ngoài Internet mở được web trong DMZ</sub>
</p>

<p align="center">
  <img src="hinh/4.2-dmz-lan.png" width="510" alt="Web Server không vào được LAN">
  <br><sub>Web Server không vào được LAN</sub>
</p>

<p align="center">
  <img src="hinh/4.2-dns-timeout.png" width="417" alt="nslookup tới 10.10.10.11 bị timeout">
  <br><sub>nslookup tới 10.10.10.11 bị timeout</sub>
</p>

> [!IMPORTANT]
> **Cần kiểm lại hai chỗ.**
> 1. Báo cáo ghi DNS thành công, nhưng ảnh là timeout. ACL đã mở UDP 53, nên thử kiểm tra dịch vụ DNS trên server đã bật và có bản ghi `www.example.com` chưa.
> 2. Theo lý thuyết, ACL không nhớ kết nối: `INTERNET_TO_DMZ` phải chặn gói trả lời từ Internet về LAN, và `DMZ_TO_LAN` phải chặn gói trả lời của web về LAN. Ảnh lại cho thấy cả hai đều thông, nên có thể chụp trước khi gắn đủ ACL. Mở file `.pkt`, chạy lại và xem bộ đếm match.

File: [`lab-4.2-dmz.pkt`](lab-4.2-dmz.pkt) · [cấu hình](cau-hinh/lab-4.2-Firewall_Router.cfg)

---

<p align="center"><a href="../03-dmz-pfsense">← Chương 3. DMZ, pfSense</a> &nbsp;·&nbsp; <a href="../../README.md"><b>Trang chính</b></a> &nbsp;·&nbsp; <a href="../05-mat-ma">Chương 5. Mật mã →</a></p>
