import socket
from crypto_utils import des_encrypt, get_des_key
import random

# Diffie-Hellman parameters
g = 5
p = 23
private_key = random.randint(1, 10)
public_key = pow(g, private_key, p)

# Create client socket
client = socket.socket()
server_ip = input("Enter server IP address: ")  # E.g. 192.168.1.5
client.connect((server_ip, 9999))

# Exchange keys
client.send(str(public_key).encode())
server_public_key = int(client.recv(1024).decode())

shared_secret = pow(server_public_key, private_key, p)
key = get_des_key(shared_secret)

# Encrypt and send the message
message = input("Enter your message: ")
encrypted = des_encrypt(message, key)
client.send(encrypted)

client.close()
