from pymongo import MongoClient
from django.conf import settings

_client = None
_db = None

def get_db():
    global _client, _db
    if _client is None:
        # Use serverSelectionTimeoutMS to fail fast if DB unreachable
        _client = MongoClient(settings.MONGODB_URI, serverSelectionTimeoutMS=5000)
        # get_default_database works if URI has a DB name, else try a default
        try:
            _db = _client.get_default_database()
        except Exception:
            # fallback: use a database named 'asd'
            _db = _client.get_database('asd')
    return _db
