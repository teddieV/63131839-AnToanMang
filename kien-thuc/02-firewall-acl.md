# 2. Firewall và ACL

## Các loại firewall

| Loại | Nhìn vào | Nhớ kết nối | Trong môn |
|---|---|---|---|
| Lọc gói (packet filter) | IP, cổng, giao thức | Không | ACL trên router Cisco |
| Stateful | Như trên, cộng trạng thái kết nối | Có | pfSense, iptables với `--state` |
| Proxy / ứng dụng | Nội dung tầng ứng dụng | Có | Chỉ học lý thuyết |

## ACL

| | Standard | Extended |
|---|---|---|
| Số hiệu | 1–99, 1300–1999 | 100–199, 2000–2699 |
| Xét | IP nguồn | Nguồn, đích, giao thức, cổng |
| Đặt | Gần đích | Gần nguồn |

Năm điều phải nhớ:

1. Xét từ trên xuống, khớp dòng nào thì dừng ở dòng đó.
2. Cuối ACL luôn có `deny any` ngầm. Quên `permit` là chặn hết.
3. Mỗi cổng, mỗi chiều chỉ gắn một ACL cho mỗi giao thức (IPv4).
4. `in` là gói đi vào router qua cổng đó, `out` là gói đi ra.
5. ACL không nhớ kết nối. Chặn một chiều thì nhớ mở đường cho gói trả lời (`established`, `echo-reply`). [Lab 3.0](../labs/03-dmz-pfsense) là ví dụ thật.

**Wildcard mask** là mask đảo: `/24` → `0.0.0.255`, `/27` → `0.0.0.31`, một máy → `host x.x.x.x`.

## iptables

- Bảng `filter`: `INPUT` (gói tới chính máy này), `FORWARD` (gói đi ngang qua), `OUTPUT` (gói máy này gửi).
- Bảng `nat`: `PREROUTING` (đổi đích, port forward), `POSTROUTING` (đổi nguồn, MASQUERADE).
- `DROP` im lặng nên bên kia chờ tới timeout. `REJECT` trả lời từ chối ngay.

Lab: [Chương 2](../labs/02-firewall-acl-iptables) · [ACL nhiều phòng ban](../labs/06-acl-gns3)
