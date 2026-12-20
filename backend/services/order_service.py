_orders = {}


def create_order(data):
    order = {
        "id": data["id"],
        "customer": data.get("customer", ""),
        "items": data.get("items", []),
        "total": data.get("total", 0),
        "status": "Pending",
    }
    _orders[order["id"]] = order
    return order


def get_order_status(order_id):
    return _orders.get(order_id)
