# Lab 1.2: vét cạn 25 khóa Caesar
# Mã nguồn theo hướng dẫn thực hành của môn (ThS. Mai Cường Thọ)

ciphertext = "DWWDFN DW QLJKW"
print("--- TIẾN HÀNH THÁM MÃ VÉT CẠN (BRUTE-FORCE) ---")
for k in range(1, 26):
    possible_plain = ""
    for char in ciphertext:
        if char.isalpha():
            possible_plain += chr((ord(char) - 65 - k) % 26 + 65)
        else:
            possible_plain += char
    print(f"Khóa k = {k:2d} | Bản rõ thử nghiệm: {possible_plain}")
