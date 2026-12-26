# Lab 1.1: mã hóa và giải mã Caesar, C = (P + k) mod 26
# Mã nguồn theo hướng dẫn thực hành của môn (ThS. Mai Cường Thọ)

def caesar_encrypt(plaintext, k):
    ciphertext = ""
    for char in plaintext.upper():
        if char.isalpha():
            ciphertext += chr((ord(char) - 65 + k) % 26 + 65)
        else:
            ciphertext += char
    return ciphertext


def caesar_decrypt(ciphertext, k):
    plaintext = ""
    for char in ciphertext.upper():
        if char.isalpha():
            plaintext += chr((ord(char) - 65 - k) % 26 + 65)
        else:
            plaintext += char
    return plaintext


msg = "ATTACK AT NIGHT"
key = 3
encrypted = caesar_encrypt(msg, key)
decrypted = caesar_decrypt(encrypted, key)
print(f"Bản rõ gốc : {msg}")
print(f"Bản mã (k={key}): {encrypted}")
print(f"Bản giải mã: {decrypted}")
