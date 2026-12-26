#!/bin/bash
# Lab 2.2: mã hóa phần điểm ảnh của một ảnh BMP bằng ECB và CBC để so sánh
# Dùng: ./ecb-cbc.sh anh.bmp   (tạo ảnh mẫu: convert -size 256x256 pattern:checkerboard -type TrueColor BMP3:anh.bmp)
set -e
IN="${1:?Thiếu file .bmp}"
KEY=00112233445566778899aabbccddeeff   # khóa mẫu, chỉ để minh họa
IV=00000000000000000000000000000000    # IV cố định, chỉ để minh họa
TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT

head -c 54 "$IN" > "$TMP/header.bin"
tail -c +55 "$IN" > "$TMP/body.bin"
openssl enc -aes-128-ecb -nosalt -in "$TMP/body.bin" -out "$TMP/ecb.bin" -K $KEY
openssl enc -aes-128-cbc -nosalt -in "$TMP/body.bin" -out "$TMP/cbc.bin" -K $KEY -iv $IV
cat "$TMP/header.bin" "$TMP/ecb.bin" > image_ecb.bmp
cat "$TMP/header.bin" "$TMP/cbc.bin" > image_cbc.bmp
echo "Đã tạo image_ecb.bmp và image_cbc.bmp"
