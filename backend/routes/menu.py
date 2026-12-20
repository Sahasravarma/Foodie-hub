from flask import Blueprint, jsonify, request
from services.menu_service import get_menu, get_categories

menu_bp = Blueprint("menu", __name__)


@menu_bp.get("")
def menu():
    items = get_menu(
        search=request.args.get("search", ""),
        category=request.args.get("category", "All"),
        food_type=request.args.get("type", "All"),
        sort=request.args.get("sort", "featured"),
    )
    return jsonify({"items": items, "count": len(items)})


@menu_bp.get("/categories")
def categories():
    return jsonify({"categories": get_categories()})
