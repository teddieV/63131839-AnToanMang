<p align="center">
  <img src="../../docs/hinh/trang-7.png" width="100%" alt="Chương 7: NAT trên GNS3">
</p>

Một router R1: bên trong `192.168.1.0/24` (`f0/0`), bên ngoài `202.1.1.0/24` (`g1/0`, IP `202.1.1.1`). Máy INTERNET là `202.1.1.10`.

Cấu hình cả ba ví dụ: [`nat-3-vi-du.cfg`](cau-hinh/nat-3-vi-du.cfg) · [project GNS3](gns3/nat-vi-du.gns3)

## Ví dụ 1: Static NAT

`192.168.1.100` ứng với `202.1.1.10`.

<p align="center">
  <img src="hinh/vd1-topology.png" width="720" alt="Topology ví dụ 1">
  <br><sub>Topology ví dụ 1</sub>
</p>

<p align="center">
  <img src="hinh/vd1-bang-nat.png" width="699" alt="Bảng NAT ví dụ 1">
  <br><sub>Bảng NAT ví dụ 1</sub>
</p>

> [!IMPORTANT]
> **Cần làm lại.** Trong bảng NAT, *Inside global* và *Outside global* đều là `202.1.1.10`: địa chỉ NAT của server trùng với IP máy INTERNET. Phép thử lại ping từ trong ra, nên chưa chứng minh được bên ngoài vào được server. Nên đổi địa chỉ NAT, ví dụ `202.1.1.100`, rồi ping từ máy INTERNET vào.

## Ví dụ 2: Dynamic NAT

Mỗi máy lấy một IP từ pool `202.1.1.177` đến `202.1.1.185`.

<p align="center">
  <img src="hinh/vd2-topology.png" width="720" alt="Topology ví dụ 2">
  <br><sub>Topology ví dụ 2</sub>
</p>

<p align="center">
  <img src="hinh/vd2-bang-nat.png" width="710" alt="192.168.1.10 nhận .177, 192.168.1.11 nhận .178">
  <br><sub>192.168.1.10 nhận .177, 192.168.1.11 nhận .178</sub>
</p>

Hết pool thì máy tiếp theo không ra được Internet. Đó là lý do cần PAT.

## Ví dụ 3: PAT

<p align="center">
  <img src="hinh/vd3-topology.png" width="720" alt="Topology ví dụ 3">
  <br><sub>Topology ví dụ 3</sub>
</p>

<p align="center">
  <img src="hinh/vd3-bang-nat.png" width="708" alt="Hai máy dùng chung 202.1.1.1, khác nhau ở số cổng">
  <br><sub>Hai máy dùng chung 202.1.1.1, khác nhau ở số cổng</sub>
</p>

Sơ đồ ghi IP chung là `202.1.1.177`, còn lệnh dùng `interface g1/0 overload` nên IP thực tế là IP của cổng, `202.1.1.1`. Muốn đúng `.177` thì tạo pool một địa chỉ rồi dùng `pool … overload`.

---

<p align="center"><a href="../06-acl-gns3">← Chương 6. ACL nhiều phòng ban</a> &nbsp;·&nbsp; <a href="../../README.md"><b>Trang chính</b></a> &nbsp;·&nbsp; <a href="../08-vlan-gns3">Chương 8. VLAN →</a></p>
