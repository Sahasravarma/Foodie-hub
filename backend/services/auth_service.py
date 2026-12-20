from hashlib import sha256
from time import time

_users = {}


def _hash(password):
    return sha256(f"foodiehub-demo-salt:{password}".encode()).hexdigest()


def register_user(data):
    email = data["email"].strip().lower()
    if email in _users:
        raise ValueError("An account with this email already exists")
    user = {
        "id": int(time() * 1000),
        "name": data["name"].strip(),
        "email": email,
        "phone": str(data["phone"]).strip(),
        "role": "user",
    }
    _users[email] = {"user": user, "passwordHash": _hash(data["password"])}
    return user


def authenticate_user(email, password):
    account = _users.get(email.strip().lower())
    if account and account["passwordHash"] == _hash(password):
        return account["user"]
    return None
