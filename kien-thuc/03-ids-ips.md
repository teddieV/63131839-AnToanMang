# 3. IDS và IPS

> Phần này mới học lý thuyết. Báo cáo thực hành chưa có lab Snort.

Firewall cổ điển chỉ đọc phần đầu gói tin và làm theo luật có sẵn. Gói tới cổng 80 được phép thì nó cho qua, dù bên trong là mã tấn công. IDS và IPS đọc cả nội dung.

| | IDS | IPS |
|---|---|---|
| Vị trí | Bên cạnh, nhận bản sao qua SPAN | Trên đường đi của gói (inline) |
| Làm gì | Cảnh báo | Cảnh báo và chặn |
| Báo nhầm thì | Phiền | Chặn nhầm người dùng thật |

**Cách phát hiện**
- Theo dấu hiệu (signature): so với mẫu đã biết. Ít báo nhầm, không bắt được kiểu mới.
- Theo bất thường (anomaly): so với mức bình thường. Bắt được kiểu mới, hay báo nhầm.

**Phạm vi**
- NIDS giám sát mạng, hợp đặt ở DMZ và mạng chứa server.
- HIDS giám sát một máy, đọc thêm log hệ thống.

**Snort** có ba chế độ: Sniffer (xem gói), Packet Logger (ghi gói), NIDS (phân tích theo luật).

```
alert tcp any any -> 192.168.1.10 80 (msg:"cmd.exe trong HTTP"; content:"cmd.exe"; sid:1000001; rev:1;)
```

Đọc theo thứ tự: hành động, giao thức, nguồn, hướng, đích, rồi phần tùy chọn. Luật tự viết dùng `sid` từ 1000000 trở lên. Đây là luật minh họa, chưa chạy thử.
