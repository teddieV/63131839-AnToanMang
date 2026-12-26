<p align="center">
  <img src="../../docs/hinh/trang-2.png" width="100%" alt="Chương 2: Tường lửa và kiểm soát truy cập">
</p>

## Lab 2.1: Packet Filtering Firewall (Packet Tracer)

Phòng Kinh doanh `10.0.1.0/24` và phòng Kỹ thuật `192.168.1.0/24` nối qua một router. Yêu cầu: PC0 vào được web, không ping được, các lưu lượng khác vẫn đi.

<p align="center">
  <img src="hinh/2.1-topology.png" width="720" alt="Topology Lab 2.1">
  <br><sub>Topology Lab 2.1</sub>
</p>

```
access-list 101 permit tcp host 10.0.1.10 host 192.168.1.10 eq 80
access-list 101 deny icmp host 10.0.1.10 192.168.1.0 0.0.0.255
access-list 101 permit ip any any
interface g0/0
 ip access-group 101 in
```

Extended ACL xét được cả đích, giao thức và cổng nên đặt gần nguồn.

| Thử từ PC0 | Kết quả |
|---|---|
| Mở `http://192.168.1.10` | Được |
| `ping 192.168.1.10` | Bị chặn, `Destination host unreachable` |
| `ftp 192.168.1.10` | Được, khớp dòng `permit ip any any` |

<p align="center">
  <img src="hinh/2.1-show-access-lists.png" width="484" alt="Bộ đếm match cho thấy từng luật đã khớp">
  <br><sub>Bộ đếm match cho thấy từng luật đã khớp</sub>
</p>

File: [`lab-2.1-firewall.pkt`](lab-2.1-firewall.pkt) · [cấu hình](cau-hinh/lab-2.1-router.cfg)

## Lab 2.2.0: Cài GNS3 và GNS3 VM

- GNS3 GUI 2.2.54 trên Windows, GNS3 VM 2.2.54 trên VirtualBox. Hai bản phải cùng phiên bản.
- GNS3 VM có 2 card: Adapter 1 NAT để ra Internet, Adapter 2 Host-Only để GUI nối vào.
- Kiểm tra: *Servers Summary* xanh cả hai, thả một VPCS nối node NAT rồi chạy `ip dhcp` và `ping 8.8.8.8`.

<p align="center">
  <img src="hinh/2.2.0-vpcs-ping.png" width="720" alt="VPCS trong GNS3 ra được Internet">
  <br><sub>VPCS trong GNS3 ra được Internet</sub>
</p>

## Lab 2.2.1: Standard ACL (GNS3)

Chặn PC1 `192.168.1.10` tới Server `192.168.2.10`, PC2 vẫn vào được.

<p align="center">
  <img src="hinh/2.2.1-topology.png" width="720" alt="Topology Lab 2.2.1">
  <br><sub>Topology Lab 2.2.1</sub>
</p>

```
access-list 10 deny host 192.168.1.10
access-list 10 permit any
interface g1/0
 ip access-group 10 out
```

Standard ACL chỉ xét IP nguồn nên đặt gần đích, để không chặn nhầm PC1 đi nơi khác.

<p align="center">
  <img src="hinh/2.2.1-pc1-bi-chan.png" width="720" alt="PC1 bị router trả về ICMP type 3 code 13: cấm bởi chính sách">
  <br><sub>PC1 bị router trả về ICMP type 3 code 13: cấm bởi chính sách</sub>
</p>

<p align="center">
  <img src="hinh/2.2.1-matches.png" width="374" alt="6 gói khớp deny, 5 gói khớp permit">
  <br><sub>6 gói khớp deny, 5 gói khớp permit</sub>
</p>

File: [project GNS3](gns3/lab-2.2.1-standard-acl.gns3) · [cấu hình](cau-hinh/lab-2.2.1-R1.cfg)

## Lab 2.3: Biến Ubuntu Server thành router biên

`VM-Client (192.168.100.10) → safe_net → VM-Firewall (192.168.100.1) → NAT → Internet`

1. VM-Firewall có 2 card: `enp0s3` NAT, `enp0s8` Internal Network tên `safe_net`.
2. Đặt IP tĩnh cho `enp0s8` bằng [netplan](cau-hinh/lab-2.3-netplan.yaml).
3. Bật `net.ipv4.ip_forward=1` trong `/etc/sysctl.conf`, chạy `sudo sysctl -p`.
4. Bật NAT: `sudo iptables -t nat -A POSTROUTING -o enp0s3 -j MASQUERADE`.

<p align="center">
  <img src="hinh/2.3-client-internet.png" width="720" alt="VM-Client phân giải tên miền và ra Internet qua VM-Firewall">
  <br><sub>VM-Client phân giải tên miền và ra Internet qua VM-Firewall</sub>
</p>

## Lab 2.4: iptables

Chính sách mặc định: chặn `INPUT` và `FORWARD`, cho `OUTPUT`. Sau đó chỉ mở những gì cần. Toàn bộ luật nằm trong [`firewall-setup.sh`](firewall-setup.sh).

<p align="center">
  <img src="hinh/2.4-toan-bo-rule.png" width="720" alt="Bộ luật sau khi cấu hình, chính sách mặc định là DROP">
  <br><sub>Bộ luật sau khi cấu hình, chính sách mặc định là DROP</sub>
</p>

| Kịch bản | Luật thêm | Kết quả |
|---|---|---|
| Chặn một IP | `-I FORWARD -s 192.168.100.50 -j DROP` | `.50` mất 100% gói, `.10` vẫn đi được |
| Chặn FTP từ mạng trong | `-I FORWARD -s 192.168.100.0/24 -p tcp --dport 21 -j DROP` | Telnet cổng 21 treo, luật khớp 9 gói |
| Chỉ `.10` được SSH | `-I INPUT … --dport 22 -j DROP`, rồi `-I INPUT -s 192.168.100.10 … -j ACCEPT` | `.10` vào được, `.50` timeout |

<p align="center">
  <img src="hinh/2.4-chan-ip.png" width="678" alt="Ping từ .50 mất hết gói, từ .10 vẫn thành công">
  <br><sub>Ping từ .50 mất hết gói, từ .10 vẫn thành công</sub>
</p>

<p align="center">
  <img src="hinh/2.4-ssh-timeout.png" width="651" alt="SSH từ .50 bị timeout">
  <br><sub>SSH từ .50 bị timeout</sub>
</p>

> [!TIP]
> **Dễ sai**
> - `-I` chèn lên đầu, `-A` thêm xuống cuối. Muốn ngoại lệ đứng trước luật chặn thì chèn ngoại lệ **sau cùng**.
> - Mở SSH trước khi đặt `INPUT DROP`, nếu không sẽ tự khóa mình ở ngoài.
> - `sudo iptables-save > /etc/iptables/rules.v4` báo thiếu quyền vì dấu `>` do shell thường thực hiện. Dùng `sudo netfilter-persistent save`.

---

<p align="center"><a href="../01-wireshark-nmap">← Chương 1. Wireshark, Nmap</a> &nbsp;·&nbsp; <a href="../../README.md"><b>Trang chính</b></a> &nbsp;·&nbsp; <a href="../03-dmz-pfsense">Chương 3. DMZ, pfSense →</a></p>
