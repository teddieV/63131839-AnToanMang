<p align="center">
  <img src="../../docs/hinh/trang-6.png" width="100%" alt="Chương 6: ACL trên mạng nhiều phòng ban (GNS3)">
</p>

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

<p align="center">
  <img src="hinh/vd1-topology.png" width="720" alt="Topology ví dụ 1">
  <br><sub>Topology ví dụ 1</sub>
</p>

<p align="center">
  <img src="hinh/vd1-bi-chan.png" width="720" alt="Máy Kế Toán bị R2 chặn">
  <br><sub>Máy Kế Toán bị R2 chặn</sub>
</p>

<p align="center">
  <img src="hinh/vd1-thong.png" width="538" alt="Máy ở mạng Servers vẫn vào được Kinh Doanh">
  <br><sub>Máy ở mạng Servers vẫn vào được Kinh Doanh</sub>
</p>

## Ví dụ 2: Chặn đúng một máy (Standard)

Cấm PC-X `172.16.30.33` vào Servers. ACL trên R1, cổng `g2/0` chiều `out`.

<p align="center">
  <img src="hinh/vd2-topology.png" width="720" alt="Topology ví dụ 2">
  <br><sub>Topology ví dụ 2</sub>
</p>

<p align="center">
  <img src="hinh/vd2-pcx-bi-chan.png" width="621" alt="PC-X bị chặn tới cả ba server">
  <br><sub>PC-X bị chặn tới cả ba server</sub>
</p>

<p align="center">
  <img src="hinh/vd2-may-khac.png" width="536" alt="Máy khác cùng phòng Nhân Sự vẫn vào được">
  <br><sub>Máy khác cùng phòng Nhân Sự vẫn vào được</sub>
</p>

## Ví dụ 3: Chặn một dịch vụ (Extended)

Cấm Kế Toán dùng FTP tới `192.168.1.20`, dịch vụ khác vẫn đi. ACL trên R1, cổng `f0/0` chiều `in`, sát nguồn.

<p align="center">
  <img src="hinh/vd3-topology.png" width="720" alt="Topology ví dụ 3">
  <br><sub>Topology ví dụ 3</sub>
</p>

<p align="center">
  <img src="hinh/vd3-ping.png" width="559" alt="Ping tới FTP server vẫn được, chỉ TCP 20 và 21 bị cấm">
  <br><sub>Ping tới FTP server vẫn được, chỉ TCP 20 và 21 bị cấm</sub>
</p>

> [!IMPORTANT]
> **Chưa kiểm chứng.** Báo cáo chưa có ảnh thử FTP bị chặn. VPCS không có lệnh `ftp`; có thể thử bằng `ping 192.168.1.20 -P 6 -p 21` (gửi TCP tới cổng 21) rồi xem `show access-lists 101`.

---

<p align="center"><a href="../05-mat-ma">← Chương 5. Mật mã</a> &nbsp;·&nbsp; <a href="../../README.md"><b>Trang chính</b></a> &nbsp;·&nbsp; <a href="../07-nat-gns3">Chương 7. NAT →</a></p>
