# Chương 1: Môi trường lab, Wireshark, Nmap

Hai máy ảo VirtualBox trên mạng Host-Only `192.168.56.0/24`: Kali `192.168.56.108` và Metasploitable2 `192.168.56.109`. Metasploitable2 là máy cố ý có lỗ hổng, chỉ dùng để học.

> Mọi phép quét và tấn công ở đây chạy trong mạng Host-Only đã cô lập, nhắm vào máy ảo của chính mình. Làm với hệ thống người khác khi chưa được phép là vi phạm pháp luật.

## Lab 1.0: Ba chế độ mạng ảo

| Chế độ | Ra Internet | Hai máy ảo thấy nhau | Dùng khi |
|---|---|---|---|
| Host-Only | Không | Có | Làm lab tấn công, cần cô lập |
| NAT | Có | Không | Cần tải gói, cập nhật |
| Bridged | Có | Có, và cả LAN thật cũng thấy | Tránh dùng cho lab tấn công |

Các bước: tạo Host-Only Adapter `192.168.56.1/24`, bật DHCP, gán Adapter 1 của cả hai máy vào mạng đó, rồi kiểm tra bằng `ip a` và `ping`.

![Kali ping được Metasploitable2 trong mạng Host-Only](hinh/ping-kali-metasploitable.png)

*Kali ping được Metasploitable2 trong mạng Host-Only*

![Host-Only không ra được Internet, đúng mục đích cô lập](hinh/host-only-khong-internet.png)

*Host-Only không ra được Internet, đúng mục đích cô lập*

![Đổi một máy sang NAT thì hai máy không còn thấy nhau: mất 100% gói](hinh/nat-khong-thay-nhau.png)

*Đổi một máy sang NAT thì hai máy không còn thấy nhau: mất 100% gói*

## Lab 1.1: Đọc lưu lượng bằng Wireshark

**Telnet gửi mật khẩu dạng chữ thường.** Lọc `tcp.port == 23`, thấy ba gói bắt tay SYN, SYN-ACK, ACK. Mở *Follow TCP Stream* thì đọc được cả tên đăng nhập và mật khẩu. Cách khắc phục là dùng SSH.

![Bắt tay ba bước của phiên Telnet](hinh/telnet-bat-tay-tcp.png)

*Bắt tay ba bước của phiên Telnet*

**SYN Flood.** Kẻ tấn công gửi hàng loạt SYN mà không hoàn tất bắt tay, làm đầy hàng đợi kết nối của máy chủ. Lọc riêng gói SYN:

```
tcp.flags.syn == 1 and tcp.flags.ack == 0
```

![Hàng loạt gói SYN từ cùng một IP nguồn, cổng nguồn tăng dần](hinh/loc-goi-syn.png)

*Hàng loạt gói SYN từ cùng một IP nguồn, cổng nguồn tăng dần*

![I/O Graph: đỉnh khoảng 19.500 gói/giây, mức nền gần bằng 0](hinh/io-graph.png)

*I/O Graph: đỉnh khoảng 19.500 gói/giây, mức nền gần bằng 0*

Dấu hiệu nhận biết: số gói SYN tăng vọt, gần như cùng một nguồn, rất ít bắt tay hoàn tất.
Phòng chống: bật SYN cookies (`net.ipv4.tcp_syncookies=1`), giới hạn tốc độ kết nối mới, lọc ở firewall.

> **Cần kiểm lại.** Ảnh chụp lệnh trong báo cáo gõ `hping3 -s` (chữ thường, là cổng nguồn) nên công cụ báo `NO FLAGS are set`. Cờ SYN phải là `-S` viết hoa. Lab cũng chưa đo ảnh hưởng lên máy đích, ví dụ thời gian phản hồi web trong lúc bị flood.

## Lab 1.2: Quét dịch vụ và lỗ hổng

```bash
nmap -sn 192.168.56.0/24          # tìm máy đang bật
nmap 192.168.56.109               # 1000 cổng TCP phổ biến
nmap -sV -O 192.168.56.109        # phiên bản dịch vụ, hệ điều hành
nmap -sC -sV 192.168.56.109       # thêm script mặc định
nmap --script vuln 192.168.56.109 # đối chiếu lỗ hổng đã biết
```

| Cổng | Dịch vụ | Phiên bản |
|---|---|---|
| 21 | ftp | vsftpd 2.3.4 |
| 22 | ssh | OpenSSH 4.7p1 Debian 8ubuntu1 |
| 23 | telnet | Linux telnetd |
| 53 | domain | ISC BIND 9.4.2 |
| 80 | http | Apache httpd 2.2.8 |

![Script vuln của Nmap nhận ra backdoor trong vsftpd 2.3.4](hinh/nmap-script-vuln.png)

*Script vuln của Nmap nhận ra backdoor trong vsftpd 2.3.4*

Sau đó dùng module có sẵn của Metasploit để kiểm chứng hai lỗ hổng. Cả hai đều cho shell quyền root:

| Lỗ hổng | Nguyên nhân | Cách xử lý |
|---|---|---|
| vsftpd 2.3.4 (CVE-2011-2523) | Gói cài đặt trên máy chủ phân phối bị chèn backdoor | Gỡ bản này, cài bản sạch, kiểm tra hash gói tải về |
| Samba `usermap_script` (CVE-2007-2447) | Tên người dùng được đưa thẳng vào shell khi bật `username map script` | Cập nhật Samba, tắt tùy chọn đó, không mở SMB ra ngoài |

![Shell nhận được chạy với uid=0 (root)](hinh/quyen-root.png)

*Shell nhận được chạy với uid=0 (root)*

![Quy trình: trinh sát, quét, khai thác, xác nhận quyền](hinh/quy-trinh.png)

*Quy trình: trinh sát, quét, khai thác, xác nhận quyền*

**Rút ra:** kẻ tấn công chỉ cần biết đúng phiên bản dịch vụ. Tắt dịch vụ không dùng và vá đúng hạn chặn được phần lớn đường vào trong lab này.
