# Chương 6: ACL trên mạng nhiều phòng ban (GNS3)

Hai router R1, R2 nối nhau qua `192.168.12.0/24`, định tuyến tĩnh.

| Phòng | Mạng | Router |
|---|---|---|
| Kế Toán | `172.16.10.0/24` | R1 |
| Servers | `192.168.1.0/24` | R1 |
| Kinh Doanh | `172.16.20.0/24` | R2 |
| Nhân Sự | `172.16.30.0/24` | R2 |

Cấu hình cả ba ví dụ: [`acl-3-vi-du.cfg`](cau-hinh/acl-3-vi-du.cfg)

## Ví dụ 1: Chặn cả một mạng (Standard)

Cấm Kế Toán vào Kinh Doanh. ACL đặt trên **R2**, cổng `f0/0` chiều `out`, sát đích.

![Topology ví dụ 1](hinh/vd1-topology.png)

*Topology ví dụ 1*

![Máy Kế Toán bị R2 chặn](hinh/vd1-bi-chan.png)

*Máy Kế Toán bị R2 chặn*

![Máy ở mạng Servers vẫn vào được Kinh Doanh](hinh/vd1-thong.png)

*Máy ở mạng Servers vẫn vào được Kinh Doanh*

## Ví dụ 2: Chặn đúng một máy (Standard)

Cấm PC-X `172.16.30.33` vào Servers. ACL trên R1, cổng `g2/0` chiều `out`.

![Topology ví dụ 2](hinh/vd2-topology.png)

*Topology ví dụ 2*

![PC-X bị chặn tới cả ba server](hinh/vd2-pcx-bi-chan.png)

*PC-X bị chặn tới cả ba server*

![Máy khác cùng phòng Nhân Sự vẫn vào được](hinh/vd2-may-khac.png)

*Máy khác cùng phòng Nhân Sự vẫn vào được*

## Ví dụ 3: Chặn một dịch vụ (Extended)

Cấm Kế Toán dùng FTP tới `192.168.1.20`, dịch vụ khác vẫn đi. ACL trên R1, cổng `f0/0` chiều `in`, sát nguồn.

![Topology ví dụ 3](hinh/vd3-topology.png)

*Topology ví dụ 3*

![Ping tới FTP server vẫn được, chỉ TCP 20 và 21 bị cấm](hinh/vd3-ping.png)

*Ping tới FTP server vẫn được, chỉ TCP 20 và 21 bị cấm*

> **Chưa kiểm chứng.** Báo cáo chưa có ảnh thử FTP bị chặn. VPCS không có lệnh `ftp`; có thể thử bằng `ping 192.168.1.20 -P 6 -p 21` (gửi TCP tới cổng 21) rồi xem `show access-lists 101`.
