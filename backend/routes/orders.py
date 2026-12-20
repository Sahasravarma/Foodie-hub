from flask import Blueprint, jsonify, request
from services.order_service import create_order, get_order_status

orders_bp = Blueprint("orders", __name__)


@orders_bp.post("")
def place_order():
    data = request.get_json(silent=True) or {}
    if not data.get("id") or not data.get("items") or not data.get("total"):
        return jsonify({"error": "Order ID, items and total are required"}), 400
    order = create_order(data)
    return jsonify({"message": "Order accepted", "order": order}), 201


@orders_bp.get("/<order_id>/status")
def status(order_id):
    order = get_order_status(order_id)
    if not order:
        return jsonify({"error": "Order not found"}), 404
    return jsonify({"orderId": order["id"], "status": order["status"]})
