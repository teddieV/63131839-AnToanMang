# Chương 7: NAT trên GNS3

Một router R1: bên trong `192.168.1.0/24` (`f0/0`), bên ngoài `202.1.1.0/24` (`g1/0`, IP `202.1.1.1`). Máy INTERNET là `202.1.1.10`.

Cấu hình cả ba ví dụ: [`nat-3-vi-du.cfg`](cau-hinh/nat-3-vi-du.cfg) · [project GNS3](gns3/nat-vi-du.gns3)

## Ví dụ 1: Static NAT

`192.168.1.100` ứng với `202.1.1.10`.

![Topology ví dụ 1](hinh/vd1-topology.png)

*Topology ví dụ 1*

![Bảng NAT ví dụ 1](hinh/vd1-bang-nat.png)

*Bảng NAT ví dụ 1*

> **Cần làm lại.** Trong bảng NAT, *Inside global* và *Outside global* đều là `202.1.1.10`: địa chỉ NAT của server trùng với IP máy INTERNET. Phép thử lại ping từ trong ra, nên chưa chứng minh được bên ngoài vào được server. Nên đổi địa chỉ NAT, ví dụ `202.1.1.100`, rồi ping từ máy INTERNET vào.

## Ví dụ 2: Dynamic NAT

Mỗi máy lấy một IP từ pool `202.1.1.177` đến `202.1.1.185`.

![Topology ví dụ 2](hinh/vd2-topology.png)

*Topology ví dụ 2*

![192.168.1.10 nhận .177, 192.168.1.11 nhận .178](hinh/vd2-bang-nat.png)

*192.168.1.10 nhận .177, 192.168.1.11 nhận .178*

Hết pool thì máy tiếp theo không ra được Internet. Đó là lý do cần PAT.

## Ví dụ 3: PAT

![Topology ví dụ 3](hinh/vd3-topology.png)

*Topology ví dụ 3*

![Hai máy dùng chung 202.1.1.1, khác nhau ở số cổng](hinh/vd3-bang-nat.png)

*Hai máy dùng chung 202.1.1.1, khác nhau ở số cổng*

Sơ đồ ghi IP chung là `202.1.1.177`, còn lệnh dùng `interface g1/0 overload` nên IP thực tế là IP của cổng, `202.1.1.1`. Muốn đúng `.177` thì tạo pool một địa chỉ rồi dùng `pool … overload`.
