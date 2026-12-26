<p align="center">
  <img src="../../docs/hinh/trang-8.png" width="100%" alt="Chương 8: VLAN trên GNS3">
</p>

## Ví dụ 1: VLAN cơ bản

Ba máy cùng dải `192.168.10.0/24`, cắm vào ba VLAN khác nhau của một switch.

<p align="center">
  <img src="hinh/vd1-topology.png" width="720" alt="Topology ví dụ 1">
  <br><sub>Topology ví dụ 1</sub>
</p>

<p align="center">
  <img src="hinh/vd1-show-vlan.png" width="720" alt="VLAN 10, 20, 30, mỗi VLAN bốn cổng">
  <br><sub>VLAN 10, 20, 30, mỗi VLAN bốn cổng</sub>
</p>

| | Trước khi chia VLAN | Sau khi chia |
|---|---|---|
| Ubuntu ping PC2 | Được | `Destination Host Unreachable` |

<p align="center">
  <img src="hinh/vd1-khong-thong.png" width="636" alt="Khác VLAN thì không thấy nhau dù cùng dải IP">
  <br><sub>Khác VLAN thì không thấy nhau dù cùng dải IP</sub>
</p>

Mỗi VLAN là một miền broadcast riêng nên gói ARP không sang được VLAN khác. Cấu hình: [`vd1-SWITCH.cfg`](cau-hinh/vd1-SWITCH.cfg)

## Ví dụ 2: Router on a Stick

Một dây trunk giữa switch và router, mỗi VLAN một sub-interface.

<p align="center">
  <img src="hinh/vd2-topology.png" width="720" alt="Topology ví dụ 2">
  <br><sub>Topology ví dụ 2</sub>
</p>

<p align="center">
  <img src="hinh/vd2-truoc.png" width="352" alt="Trước khi cấu hình router: không tới được gateway">
  <br><sub>Trước khi cấu hình router: không tới được gateway</sub>
</p>

<p align="center">
  <img src="hinh/vd2-sau.png" width="551" alt="Sau khi cấu hình: VLAN 10 ping được VLAN 20">
  <br><sub>Sau khi cấu hình: VLAN 10 ping được VLAN 20</sub>
</p>

Cấu hình: [`vd2-SW.cfg`](cau-hinh/vd2-SW.cfg) · [`vd2-R1.cfg`](cau-hinh/vd2-R1.cfg). Trên sub-interface phải gõ `encapsulation dot1Q` **trước** `ip address`, IOS không nhận thứ tự ngược lại.

## Ví dụ 3: Switch Layer 3 và VTP

MSW là VTP Server, SW1 và SW2 là Client trong domain `CNTT`. Tạo VLAN một lần trên MSW, hai switch kia tự nhận. MSW bật `ip routing` để định tuyến giữa bốn VLAN.

<p align="center">
  <img src="hinh/vd3-topology.png" width="720" alt="Topology ví dụ 3">
  <br><sub>Topology ví dụ 3</sub>
</p>

<p align="center">
  <img src="hinh/vd3-vtp.png" width="691" alt="SW1 ở chế độ Client, đã nhận VLAN từ domain CNTT">
  <br><sub>SW1 ở chế độ Client, đã nhận VLAN từ domain CNTT</sub>
</p>

<p align="center">
  <img src="hinh/vd3-ping.png" width="540" alt="PC1 ping được ba VLAN còn lại">
  <br><sub>PC1 ping được ba VLAN còn lại</sub>
</p>

Cấu hình: [`vd3-MSW-SW1-SW2.cfg`](cau-hinh/vd3-MSW-SW1-SW2.cfg) · [project GNS3](gns3/vd3-switch-layer3.gns3)

| | Router on a Stick | Switch Layer 3 |
|---|---|---|
| Thiết bị | Router + switch thường | Một switch Layer 3 |
| Đường đi giữa VLAN | Dồn qua một dây trunk | Chuyển ngay trong switch |
| Hợp với | Mạng nhỏ, tận dụng router có sẵn | Nhiều VLAN, lưu lượng nội bộ lớn |

---

<p align="center"><a href="../07-nat-gns3">← Chương 7. NAT</a> &nbsp;·&nbsp; <a href="../../README.md"><b>Trang chính</b></a></p>
