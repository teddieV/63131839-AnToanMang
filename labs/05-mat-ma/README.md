<p align="center">
  <img src="../../docs/hinh/trang-5.png" width="100%" alt="Chương 5: Hệ mật mã và chữ ký số">
</p>

Chạy trên Kali Linux, Python 3.13, OpenSSL 3.6.2.

## Lab 1: Caesar và vét cạn

Mã hóa: `C = (P + k) mod 26`. Giải mã: `P = (C - k) mod 26`.

```bash
python3 caesar.py              # ATTACK AT NIGHT, k=3 → DWWDFN DW QLJKW
python3 brute_force_caesar.py  # thử đủ 25 khóa, k=3 đọc được
```

<p align="center">
  <img src="hinh/1-vet-can.png" width="448" alt="Vét cạn 25 khóa, chỉ dòng k=3 có nghĩa">
  <br><sub>Vét cạn 25 khóa, chỉ dòng k=3 có nghĩa</sub>
</p>

Hai điểm yếu: chỉ có 25 khóa, và cùng một chữ luôn ra cùng một chữ (hai chữ T trong ATTACK đều thành W) nên đoán được theo tần suất. AES-128 có 2^128 khóa.

## Lab 2: AES, so sánh ECB và CBC

```bash
openssl enc -aes-256-cbc -salt -pbkdf2 -in secret_data.txt -out secret_data.enc
openssl enc -d -aes-256-cbc -pbkdf2 -in secret_data.enc -out secret_restored.txt
```

`-salt` thêm giá trị ngẫu nhiên, `-pbkdf2` biến mật khẩu thành khóa. Bỏ `-k` để OpenSSL hỏi mật khẩu, tránh lưu mật khẩu vào lịch sử lệnh.

Script [`ecb-cbc.sh`](ecb-cbc.sh) giữ 54 byte header của ảnh BMP, chỉ mã hóa phần điểm ảnh rồi ghép lại để xem được:

<p align="center">
  <img src="hinh/2-ecb-cbc.png" width="720" alt="Ảnh gốc, mã hóa ECB, mã hóa CBC">
  <br><sub>Ảnh gốc, mã hóa ECB, mã hóa CBC</sub>
</p>

ECB mã hóa từng khối riêng, khối giống nhau cho bản mã giống nhau nên lộ họa tiết. CBC trộn khối trước vào khối sau nên ảnh thành nhiễu.

> [!NOTE]
> IV toàn số 0 và khóa cố định trong script chỉ để so sánh hai chế độ. Dùng thật thì IV phải ngẫu nhiên cho mỗi lần mã hóa.

## Lab 3: RSA và chữ ký số

```bash
openssl genpkey -algorithm RSA -out private_key.pem -pkeyopt rsa_keygen_bits:2048
openssl rsa -pubout -in private_key.pem -out public_key.pem
openssl dgst -sha256 -sign private_key.pem -out contract.sig contract.txt
openssl dgst -sha256 -verify public_key.pem -signature contract.sig contract.txt
```

Ký bằng khóa riêng, kiểm tra bằng khóa công khai.

<p align="center">
  <img src="hinh/3-verified-ok.png" width="701" alt="Hợp đồng nguyên vẹn: Verified OK">
  <br><sub>Hợp đồng nguyên vẹn: Verified OK</sub>
</p>

<p align="center">
  <img src="hinh/3-verification-failure.png" width="698" alt="Thêm mấy chữ vào hợp đồng: Verification failure">
  <br><sub>Thêm mấy chữ vào hợp đồng: Verification failure</sub>
</p>

File `.pem` đã được `.gitignore` chặn. Không đưa khóa riêng lên GitHub, kể cả khóa thực hành.

## Lab 4: Hàm băm

```bash
sha256sum contract.txt > checksums.txt
sha256sum -c checksums.txt
```

<p align="center">
  <img src="hinh/4-checksum-failed.png" width="573" alt="Sửa file thì sha256sum báo FAILED">
  <br><sub>Sửa file thì sha256sum báo FAILED</sub>
</p>

Băm chỉ phát hiện file đã đổi. Nó không chứng minh ai tạo file, muốn vậy cần chữ ký số như Lab 3.

## Chưa có trong báo cáo

Hướng dẫn của môn còn các phần này, báo cáo chưa ghi lại kết quả: hiệu ứng thác đổ của SHA-256 (4.2), PBKDF2 kèm salt cho mật khẩu, mã hóa lai RSA + AES, bắt gói TLS handshake và xem chứng chỉ X.509 (Lab 5).

---

<p align="center"><a href="../04-nat-dmz-cisco">← Chương 4. NAT, DMZ trên Cisco</a> &nbsp;·&nbsp; <a href="../../README.md"><b>Trang chính</b></a> &nbsp;·&nbsp; <a href="../06-acl-gns3">Chương 6. ACL nhiều phòng ban →</a></p>
