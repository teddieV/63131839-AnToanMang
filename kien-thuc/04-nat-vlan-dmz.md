# 4. NAT, VLAN, DMZ

## NAT

| Loại | Ánh xạ | Ngoài chủ động vào được | Dùng cho |
|---|---|---|---|
| Static | 1 – 1 cố định | Có | Máy chủ công khai |
| Dynamic | Lấy từ pool | Không ổn định | Ít gặp |
| PAT (overload) | Nhiều – 1, phân biệt bằng cổng | Không | Cả văn phòng ra Internet |

Dải IP riêng: `10.0.0.0/8`, `172.16.0.0/12` (từ 172.16 đến 172.31), `192.168.0.0/16`.

NAT giấu địa chỉ bên trong nhưng không thay được firewall.

## VLAN

- Chia một switch thành nhiều mạng logic, mỗi VLAN một miền broadcast.
- **Access port** thuộc một VLAN, cắm máy. **Trunk port** chở nhiều VLAN, gắn thẻ 802.1Q.
- Hai VLAN muốn nói chuyện phải qua tầng 3: router on a stick hoặc switch Layer 3.
- VTP chép danh sách VLAN từ Server sang Client. Cẩn thận: cắm vào mạng một switch cùng domain có số revision cao hơn có thể ghi đè hết VLAN.

## DMZ

| Từ → đến | Chính sách |
|---|---|
| INSIDE → DMZ, OUTSIDE | Cho |
| OUTSIDE → DMZ | Chỉ đúng dịch vụ cần mở |
| OUTSIDE → INSIDE | Chặn |
| DMZ → INSIDE | **Chặn**, đây là lý do có DMZ |

Lab: [DMZ, pfSense](../labs/03-dmz-pfsense) · [NAT, DMZ trên Cisco](../labs/04-nat-dmz-cisco) · [NAT](../labs/07-nat-gns3) · [VLAN](../labs/08-vlan-gns3)
