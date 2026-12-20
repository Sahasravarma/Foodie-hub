from flask import Flask, jsonify
from flask_cors import CORS
from routes.auth import auth_bp
from routes.menu import menu_bp
from routes.orders import orders_bp


def create_app():
    app = Flask(__name__)
    CORS(app, resources={r"/api/*": {"origins": ["http://localhost:5173", "http://127.0.0.1:5173"]}})
    app.register_blueprint(auth_bp, url_prefix="/api/auth")
    app.register_blueprint(menu_bp, url_prefix="/api/menu")
    app.register_blueprint(orders_bp, url_prefix="/api/orders")

    @app.get("/api/health")
    def health():
        return jsonify({"status": "ok", "service": "FoodieHub Flask API"})

    @app.errorhandler(404)
    def not_found(_):
        return jsonify({"error": "API endpoint not found"}), 404

    return app


app = create_app()

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
