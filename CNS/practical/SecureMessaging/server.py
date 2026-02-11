import socket
from crypto_utils import des_decrypt, get_des_key
import random

# Diffie-Hellman parameters
g = 5
p = 23
private_key = random.randint(1, 10)
public_key = pow(g, private_key, p)

# Create server socket
server = socket.socket()
server.bind(('0.0.0.0', 9999))
server.listen(1)
print("Server is listening...")

conn, addr = server.accept()
print("Connected to:", addr)

# Receive client's public key
client_public_key = int(conn.recv(1024).decode())
conn.send(str(public_key).encode())

# Calculate shared secret
shared_secret = pow(client_public_key, private_key, p)
key = get_des_key(shared_secret)

# Receive and decrypt the message
encrypted_message = conn.recv(1024)
decrypted_message = des_decrypt(encrypted_message, key)
print("Decrypted message from client:", decrypted_message)

conn.close()
