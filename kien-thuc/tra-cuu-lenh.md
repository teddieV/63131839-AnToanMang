# Tra cứu lệnh

## Cisco IOS

```
! ACL
access-list 10 deny host 192.168.1.10
access-list 10 permit any
access-list 101 permit tcp any host 172.16.1.200 eq 80
ip access-group 101 in                              ! gõ trong interface
show access-lists

! NAT
ip nat inside                                       ! gõ trong interface phía trong
ip nat outside                                      ! gõ trong interface phía ngoài
ip nat inside source static 192.168.1.100 203.0.113.2
ip nat inside source list 1 interface g1/0 overload
show ip nat translations

! VLAN
vlan 10
switchport mode access
switchport access vlan 10
switchport trunk encapsulation dot1q
switchport mode trunk
show vlan brief
show interfaces trunk

! Chung
show ip interface brief
show ip route
show running-config
copy running-config startup-config
```

## iptables

```bash
sudo iptables -L -v -n --line-numbers
sudo iptables -A INPUT -p tcp --dport 22 -j ACCEPT   # thêm cuối
sudo iptables -I INPUT -s 192.168.100.50 -j DROP     # chèn đầu
sudo iptables -D INPUT 3                             # xóa luật số 3
sudo iptables -t nat -A POSTROUTING -o enp0s3 -j MASQUERADE
sudo netfilter-persistent save
```

## Nmap

```bash
nmap -sn 192.168.56.0/24     # tìm máy đang bật
nmap -sV -O <ip>             # phiên bản dịch vụ, hệ điều hành
nmap -p 21,22,80 <ip>        # chỉ quét vài cổng
nmap --script vuln <ip>      # lỗ hổng đã biết
```

## Bộ lọc Wireshark

```
ip.addr == 192.168.56.109
tcp.port == 23
icmp.type == 8
tcp.flags.syn == 1 and tcp.flags.ack == 0
tls.handshake
```

## OpenSSL

```bash
openssl enc -aes-256-cbc -salt -pbkdf2 -in a.txt -out a.enc
openssl enc -d -aes-256-cbc -pbkdf2 -in a.enc -out a.txt
openssl genpkey -algorithm RSA -out private_key.pem -pkeyopt rsa_keygen_bits:2048
openssl rsa -pubout -in private_key.pem -out public_key.pem
openssl dgst -sha256 -sign private_key.pem -out a.sig a.txt
openssl dgst -sha256 -verify public_key.pem -signature a.sig a.txt
sha256sum -c checksums.txt
```

## VPCS (GNS3)

```
ip 192.168.1.10/24 192.168.1.1
show ip
ping 172.16.1.200 -c 4
save
```
