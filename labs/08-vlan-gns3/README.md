# Chương 8: VLAN trên GNS3

## Ví dụ 1: VLAN cơ bản

Ba máy cùng dải `192.168.10.0/24`, cắm vào ba VLAN khác nhau của một switch.

![Topology ví dụ 1](hinh/vd1-topology.png)

*Topology ví dụ 1*

![VLAN 10, 20, 30, mỗi VLAN bốn cổng](hinh/vd1-show-vlan.png)

*VLAN 10, 20, 30, mỗi VLAN bốn cổng*

| | Trước khi chia VLAN | Sau khi chia |
|---|---|---|
| Ubuntu ping PC2 | Được | `Destination Host Unreachable` |

![Khác VLAN thì không thấy nhau dù cùng dải IP](hinh/vd1-khong-thong.png)

*Khác VLAN thì không thấy nhau dù cùng dải IP*

Mỗi VLAN là một miền broadcast riêng nên gói ARP không sang được VLAN khác. Cấu hình: [`vd1-SWITCH.cfg`](cau-hinh/vd1-SWITCH.cfg)

## Ví dụ 2: Router on a Stick

Một dây trunk giữa switch và router, mỗi VLAN một sub-interface.

![Topology ví dụ 2](hinh/vd2-topology.png)

*Topology ví dụ 2*

![Trước khi cấu hình router: không tới được gateway](hinh/vd2-truoc.png)

*Trước khi cấu hình router: không tới được gateway*

![Sau khi cấu hình: VLAN 10 ping được VLAN 20](hinh/vd2-sau.png)

*Sau khi cấu hình: VLAN 10 ping được VLAN 20*

Cấu hình: [`vd2-SW.cfg`](cau-hinh/vd2-SW.cfg) · [`vd2-R1.cfg`](cau-hinh/vd2-R1.cfg). Trên sub-interface phải gõ `encapsulation dot1Q` **trước** `ip address`, IOS không nhận thứ tự ngược lại.

## Ví dụ 3: Switch Layer 3 và VTP

MSW là VTP Server, SW1 và SW2 là Client trong domain `CNTT`. Tạo VLAN một lần trên MSW, hai switch kia tự nhận. MSW bật `ip routing` để định tuyến giữa bốn VLAN.

![Topology ví dụ 3](hinh/vd3-topology.png)

*Topology ví dụ 3*

![SW1 ở chế độ Client, đã nhận VLAN từ domain CNTT](hinh/vd3-vtp.png)

*SW1 ở chế độ Client, đã nhận VLAN từ domain CNTT*

![PC1 ping được ba VLAN còn lại](hinh/vd3-ping.png)

*PC1 ping được ba VLAN còn lại*

Cấu hình: [`vd3-MSW-SW1-SW2.cfg`](cau-hinh/vd3-MSW-SW1-SW2.cfg) · [project GNS3](gns3/vd3-switch-layer3.gns3)

| | Router on a Stick | Switch Layer 3 |
|---|---|---|
| Thiết bị | Router + switch thường | Một switch Layer 3 |
| Đường đi giữa VLAN | Dồn qua một dây trunk | Chuyển ngay trong switch |
| Hợp với | Mạng nhỏ, tận dụng router có sẵn | Nhiều VLAN, lưu lượng nội bộ lớn |
