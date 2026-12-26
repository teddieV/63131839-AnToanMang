<p align="center">
  <img src="../../docs/hinh/trang-3.png" width="100%" alt="Chương 3: Vùng DMZ">
</p>

DMZ là vùng đặt máy chủ công khai, tách khỏi mạng nội bộ. Máy chủ web có bị chiếm thì kẻ tấn công vẫn chưa vào được LAN.

| Vùng | Mạng | Mức tin cậy |
|---|---|---|
| OUTSIDE | `192.168.122.0/24` | Không tin |
| DMZ | `172.16.1.0/24` | Bán tin cậy |
| INSIDE | `192.168.1.0/24` | Tin cậy |

## Lab 3.0: DMZ bằng ACL trên router Cisco

<p align="center">
  <img src="hinh/3.0-topology.png" width="720" alt="Topology ba vùng, router SECURITY-GW đóng vai firewall">
  <br><sub>Topology ba vùng, router SECURITY-GW đóng vai firewall</sub>
</p>

| ACL | Gắn ở | Làm gì |
|---|---|---|
| 101 | `g1/0 in` (OUTSIDE) | Chặn vào INSIDE; chỉ cho web 80, 443 và ping tới `172.16.1.200` |
| 102 | `g3/0 in` (DMZ) | Cho gói trả lời về INSIDE, chặn DMZ tự mở kết nối vào INSIDE |
| 103 | `g2/0 in` (INSIDE) | Cho INSIDE đi mọi nơi |

Cấu hình đầy đủ: [`lab-3.0-SECURITY-GW.cfg`](cau-hinh/lab-3.0-SECURITY-GW.cfg) · [project GNS3](gns3/lab-3.0-dmz-acl.gns3)

| Phép thử | Trước ACL | Sau ACL |
|---|---|---|
| OUTSIDE → DMZ (ping web) | Được | Được |
| OUTSIDE → INSIDE | Được, không an toàn | Bị chặn |
| INSIDE → DMZ | Được | Được |
| DMZ → INSIDE | Chưa thử | Bị chặn |
| INSIDE → OUTSIDE | Được | **Timeout** |

<p align="center">
  <img src="hinh/3.0-acl101.png" width="670" alt="PC3 ping được web server nhưng bị chặn khi vào INSIDE">
  <br><sub>PC3 ping được web server nhưng bị chặn khi vào INSIDE</sub>
</p>

<p align="center">
  <img src="hinh/3.0-acl102.png" width="647" alt="WebServer không vào được INSIDE, vẫn ra được OUTSIDE">
  <br><sub>WebServer không vào được INSIDE, vẫn ra được OUTSIDE</sub>
</p>

<p align="center">
  <img src="hinh/3.0-acl103.png" width="720" alt="Sau khi gắn ACL 103, PC1 ping PC3 bị timeout">
  <br><sub>Sau khi gắn ACL 103, PC1 ping PC3 bị timeout</sub>
</p>

> [!NOTE]
> **Bài học từ lỗi timeout.** Báo cáo gốc chưa nhắc tới lỗi này. PC1 gửi gói ra được, nhưng gói trả lời của PC3 đi vào `g1/0` và khớp ngay dòng đầu của ACL 101 (`deny ip any 192.168.1.0 0.0.0.255`). ACL không nhớ kết nối nên phải tự mở đường về, đặt **trước** dòng deny:
>
> ```
> access-list 101 permit icmp any 192.168.1.0 0.0.0.255 echo-reply
> access-list 101 permit tcp any 192.168.1.0 0.0.0.255 established
> ```
>
> Hai dòng này là hướng sửa theo lý thuyết, chưa chạy lại trên GNS3.

## Lab 3.1: Cài pfSense CE 2.9.0 trên VirtualBox

- Máy ảo FreeBSD 64-bit, RAM từ 1 GB, ổ 20 GB, cài bằng Netgate Installer v1.2.
- Adapter 1 NAT là WAN (`em0`), Adapter 2 Host-Only là LAN (`em1`, `192.168.1.1/24`).
- Chọn card *Intel PRO/1000 MT Desktop* để tên cổng là `em0`, `em1`. Chọn virtio thì tên là `vtnet0`, `vtnet1`.
- Cài xong phải gỡ ISO, nếu không máy khởi động lại vào trình cài đặt.

## Lab 3.2: DMZ bằng pfSense trên GNS3

Giữ topology Lab 3.0, thay router bằng pfSense. Kali nằm ở INSIDE, Metasploitable2 `172.16.1.200` làm web server trong DMZ.

<p align="center">
  <img src="hinh/3.2-topology.png" width="720" alt="Topology Lab 3.2: pfSense đứng giữa ba vùng">
  <br><sub>Topology Lab 3.2: pfSense đứng giữa ba vùng</sub>
</p>

Chuẩn bị:
1. Thêm Adapter 3 cho pfSense (`em2`, OPT1, `172.16.1.1/24`). WAN đặt tĩnh `192.168.122.254/24`.
2. Trong GNS3 đặt pfSense 3 adapter và tích *Allow GNS3 to use any configured VirtualBox adapter*, nếu không sẽ báo `Attachment already configured`.
3. WAN của lab dùng IP riêng nên phải bỏ *Block private networks* ở Interfaces → WAN.

Luật xét từ trên xuống, khớp là dừng:

| Cổng | Luật |
|---|---|
| WAN | Pass TCP 80 và 443 tới `172.16.1.200`; Pass ICMP tới `172.16.1.0/24`; còn lại chặn mặc định |
| LAN | Giữ luật mặc định cho LAN đi mọi nơi |
| OPT1 (DMZ) | 1. Block DMZ → INSIDE. 2. Pass DMZ → any |

<p align="center">
  <img src="hinh/3.2-rule-wan.png" width="720" alt="Luật trên WAN">
  <br><sub>Luật trên WAN</sub>
</p>

<p align="center">
  <img src="hinh/3.2-rule-dmz.png" width="720" alt="Luật trên DMZ: Block phải đứng trên Pass">
  <br><sub>Luật trên DMZ: Block phải đứng trên Pass</sub>
</p>

<p align="center">
  <img src="hinh/3.2-curl-web.png" width="392" alt="Kali ở INSIDE gọi được web server trong DMZ">
  <br><sub>Kali ở INSIDE gọi được web server trong DMZ</sub>
</p>

<p align="center">
  <img src="hinh/3.2-inside-outside.png" width="560" alt="PC1 ping PC3 ở OUTSIDE thành công">
  <br><sub>PC1 ping PC3 ở OUTSIDE thành công</sub>
</p>

**So với Lab 3.0:** INSIDE → OUTSIDE chạy ngay mà không cần luật cho chiều về, vì pfSense là firewall stateful, nhớ kết nối đã mở.

> [!IMPORTANT]
> **Chưa kiểm chứng.** Báo cáo chưa có ảnh thử OUTSIDE → DMZ và DMZ → INSIDE qua pfSense. Ảnh luật DMZ chụp lúc chưa bấm *Apply Changes*. Metasploitable2 không mở cổng 443 nên luật HTTPS cũng chưa thử được.

File: [project GNS3](gns3/lab-3.2-dmz-pfsense.gns3) (cần tự có máy ảo pfSense, Kali, Metasploitable2)

---

<p align="center"><a href="../02-firewall-acl-iptables">← Chương 2. Firewall, ACL, iptables</a> &nbsp;·&nbsp; <a href="../../README.md"><b>Trang chính</b></a> &nbsp;·&nbsp; <a href="../04-nat-dmz-cisco">Chương 4. NAT, DMZ trên Cisco →</a></p>
