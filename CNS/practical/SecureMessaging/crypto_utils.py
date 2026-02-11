from Crypto.Cipher import DES
from Crypto.Random import get_random_bytes
import hashlib

# Pad data to be multiple of 8 bytes for DES
def pad(text):
    while len(text) % 8 != 0:
        text += ' '
    return text

def get_des_key(shared_secret):
    # Use SHA256 to hash the shared secret and take first 8 bytes
    return hashlib.sha256(str(shared_secret).encode()).digest()[:8]

def des_encrypt(message, key):
    cipher = DES.new(key, DES.MODE_ECB)
    padded_text = pad(message)
    return cipher.encrypt(padded_text.encode())

def des_decrypt(ciphertext, key):
    cipher = DES.new(key, DES.MODE_ECB)
    decrypted = cipher.decrypt(ciphertext).decode()
    return decrypted.strip()
