from flask import Blueprint, jsonify, request
from services.auth_service import register_user, authenticate_user

auth_bp = Blueprint("auth", __name__)


@auth_bp.post("/register")
def register():
    data = request.get_json(silent=True) or {}
    required = ("name", "email", "phone", "password")
    if any(not str(data.get(field, "")).strip() for field in required):
        return jsonify({"error": "Name, email, phone and password are required"}), 400
    try:
        user = register_user(data)
        return jsonify({"message": "Registration successful", "user": user}), 201
    except ValueError as error:
        return jsonify({"error": str(error)}), 409


@auth_bp.post("/login")
def login():
    data = request.get_json(silent=True) or {}
    email = str(data.get("email", "")).strip()
    password = str(data.get("password", ""))
    if not email or not password:
        return jsonify({"error": "Email and password are required"}), 400
    user = authenticate_user(email, password)
    if not user:
        return jsonify({"error": "Invalid email or password"}), 401
    return jsonify({"message": "Login successful", "user": user})
