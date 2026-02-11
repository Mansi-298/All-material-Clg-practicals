import socket
import hashlib
from Crypto.PublicKey import RSA
from Crypto.Cipher import PKCS1_OAEP

socket_obj = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
socket_obj.bind((socket.gethostname(), 1024))
socket_obj.listen(5)

message = "hello"
hasher = hashlib.sha256()
hasher.update(message.encode())
finalmessage = message + "$$$$$" + hasher.hexdigest()
data = finalmessage.encode("utf-8")

recipient_key = RSA.import_key(open("receiver.pem").read())
cipher_rsa = PKCS1_OAEP.new(recipient_key)
ciphertext = cipher_rsa.encrypt(data)

print("Server is ready")

client_socket, addr = socket_obj.accept()
print("Got connection from", addr)

client_socket.send(ciphertext)

response = client_socket.recv(1024).decode("utf-8")
print("Received:", response)

client_socket.close()
socket_obj.close()
