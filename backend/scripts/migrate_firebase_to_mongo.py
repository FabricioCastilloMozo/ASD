"""
OPCIONAL MIGRATION SCRIPT
"""
import os
from pathlib import Path
import firebase_admin
from firebase_admin import credentials, firestore
from pymongo import MongoClient
from dotenv import load_dotenv

load_dotenv(dotenv_path=Path(__file__).resolve().parent.parent / '.env')

SA_PATH = Path(__file__).resolve().parent / 'firebase-sa.json'
if not SA_PATH.exists():
    raise SystemExit("Service account JSON not found at backend/scripts/firebase-sa.json")

cred = credentials.Certificate(str(SA_PATH))
firebase_admin.initialize_app(cred)

fs = firestore.client()
mongo = MongoClient(os.getenv('MONGODB_URI', 'mongodb://127.0.0.1:27017/asd'))
mongo_db = mongo.get_default_database() or mongo.get_database('asd')

def migrate_collection(collection_name):
    docs = fs.collection(collection_name).stream()
    col = mongo_db[collection_name]
    for doc in docs:
        data = doc.to_dict()
        if 'uid' not in data:
            data['uid'] = doc.id
        col.replace_one({'uid': data['uid']}, data, upsert=True)
        print('Migrated', collection_name, doc.id)

if __name__ == '__main__':
    migrate_collection('usuarios')
    migrate_collection('otra_coleccion')
