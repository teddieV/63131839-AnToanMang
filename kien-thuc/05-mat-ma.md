# 5. Mật mã

| | Đối xứng | Bất đối xứng | Hàm băm |
|---|---|---|---|
| Khóa | 1 khóa chung | Cặp khóa công khai, riêng | Không có |
| Ví dụ | AES, 3DES | RSA, ECC | SHA-256 |
| Tốc độ | Nhanh | Chậm | Nhanh |
| Dùng để | Mã hóa dữ liệu | Trao khóa, ký số | Kiểm tra toàn vẹn |
| Điểm khó | Trao khóa an toàn | Biết khóa công khai là của ai | Không chứng minh được nguồn gốc |

**Dùng khóa nào**
- Gửi bí mật cho B: mã hóa bằng khóa **công khai của B**, B giải bằng khóa riêng.
- Ký: dùng khóa **riêng của mình**, ai cũng kiểm tra được bằng khóa công khai của mình.

**Mã hóa lai:** dùng bất đối xứng để thống nhất khóa phiên, rồi mã hóa dữ liệu bằng đối xứng. TLS và IPsec làm theo ý này.

**PKI:** CA ký chứng chỉ X.509 để xác nhận khóa công khai thuộc về ai.

**ECB và CBC:** ECB để lộ họa tiết vì khối giống nhau cho bản mã giống nhau. Không dùng ECB cho dữ liệu thật.

**Lưu mật khẩu:** không lưu chữ thường, không chỉ băm SHA-256. Dùng hàm chậm kèm salt như PBKDF2, bcrypt, Argon2.

**Caesar:** `C = (P + k) mod 26`. Ví dụ k = 3: `HELLO` → `KHOOR`.

Lab: [Chương 5](../labs/05-mat-ma)
