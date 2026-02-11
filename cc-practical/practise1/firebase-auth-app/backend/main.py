from flask import Flask, request, jsonify
from google.cloud import datastore
import firebase_admin
from firebase_admin import auth, credentials

app = Flask(__name__)
cred = credentials.ApplicationDefault()
firebase_admin.initialize_app(cred)
db = datastore.Client()

@app.route('/store_user', methods=['POST'])
def store_user():
    data = request.get_json()
    id_token = data['idToken']

    try:
        decoded_token = auth.verify_id_token(id_token)
        uid = decoded_token['uid']
        email = decoded_token.get('email', '')

        # Store in Datastore
        key = db.key('User', uid)
        entity = datastore.Entity(key=key)
        entity.update({
            'email': email,
            'created_at': datastore.helpers.utcnow()
        })
        db.put(entity)
        return jsonify({'status': 'User stored successfully'}), 200

    except Exception as e:
        return jsonify({'error': str(e)}), 400
