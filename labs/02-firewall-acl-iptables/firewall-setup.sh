#!/bin/bash
# Firewall cơ bản cho VM-Firewall (Lab 2.4). Chạy: sudo ./firewall-setup.sh
# Script XÓA toàn bộ luật iptables hiện có. Chỉ chạy trên máy lab.
# enp0s3: ra Internet (NAT) | enp0s8: mạng nội bộ 192.168.100.0/24

iptables -F; iptables -X; iptables -t nat -F; iptables -t nat -X
iptables -P INPUT DROP
iptables -P FORWARD DROP
iptables -P OUTPUT ACCEPT

iptables -A INPUT -i lo -j ACCEPT
iptables -A INPUT -m state --state ESTABLISHED,RELATED -j ACCEPT
iptables -A FORWARD -m state --state ESTABLISHED,RELATED -j ACCEPT
iptables -A INPUT -s 192.168.100.0/24 -p tcp --dport 22 -j ACCEPT
iptables -A INPUT -s 192.168.100.0/24 -p icmp --icmp-type echo-request -j ACCEPT

iptables -A FORWARD -s 192.168.100.0/24 -p tcp --dport 80 -j ACCEPT
iptables -A FORWARD -s 192.168.100.0/24 -p tcp --dport 443 -j ACCEPT
iptables -A FORWARD -s 192.168.100.0/24 -p udp --dport 53 -j ACCEPT
iptables -A FORWARD -s 192.168.100.0/24 -p icmp --icmp-type echo-request -j ACCEPT

iptables -t nat -A POSTROUTING -o enp0s3 -j MASQUERADE
echo "Firewall configuration completed!"
