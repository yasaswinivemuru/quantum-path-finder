import json
from flask import Blueprint, request, jsonify
from database import db
from models import Vehicle, DeliveryPoint, TrafficZone, OptimizedRoute, RouteHistory
from quantum_optimizer import qaoa_optimize
from optimizer import get_real_route_geometry

api = Blueprint("api", __name__, url_prefix="/api")


@api.get("/health")
def health():
    return jsonify({
        "status": "healthy",
        "service": "Quantum Path Finder API"
    })


@api.get("/vehicles")
def get_vehicles():
    seed_if_empty()
    vehicles = Vehicle.query.all()
    return jsonify([v.to_dict() for v in vehicles])


@api.post("/vehicles")
def create_vehicle():
    data = request.get_json() or {}

    vehicle = Vehicle(
        name=data.get("name", "Quantum Truck"),
        status=data.get("status", "active"),
        fuel_capacity=data.get("fuel_capacity", 60),
        current_location=data.get("current_location", "17.385,78.4867")
    )

    db.session.add(vehicle)
    db.session.commit()

    return jsonify(vehicle.to_dict()), 201


@api.get("/delivery-points")
def get_points():
    seed_if_empty()
    points = DeliveryPoint.query.all()
    return jsonify([p.to_dict() for p in points])


@api.post("/delivery-points")
def create_point():
    data = request.get_json() or {}

    point = DeliveryPoint(
        latitude=float(data["latitude"]),
        longitude=float(data["longitude"]),
        priority=int(data.get("priority", 5))
    )

    db.session.add(point)
    db.session.commit()

    return jsonify(point.to_dict()), 201


@api.get("/traffic-zones")
def get_traffic():
    seed_if_empty()
    zones = TrafficZone.query.all()
    return jsonify([z.to_dict() for z in zones])


@api.post("/traffic-zones")
def create_traffic():
    data = request.get_json() or {}

    zone = TrafficZone(
        latitude=float(data["latitude"]),
        longitude=float(data["longitude"]),
        intensity=float(data.get("intensity", 0.6))
    )

    db.session.add(zone)
    db.session.commit()

    return jsonify(zone.to_dict()), 201


@api.post("/optimize-route")
def optimize_route():
    payload = request.get_json() or {}

    points = payload.get("points") or [
        p.to_dict() for p in DeliveryPoint.query.all()
    ]

    zones = payload.get("traffic_zones") or [
        z.to_dict() for z in TrafficZone.query.all()
    ]

    if len(points) < 2:
        return jsonify({
            "error": "At least two delivery points are required"
        }), 400

    result = qaoa_optimize(points, zones)

    route_coordinates = get_real_route_geometry(
        points,
        result["optimized_route"]
    )

    result["route_coordinates"] = route_coordinates

    saved = OptimizedRoute(
        route_data=json.dumps(result),
        optimization_score=result["optimization_score"]
    )

    history_item = RouteHistory(
        distance=result["optimized_distance"],
        fuel_saved=result["fuel_saved"],
        algorithm_used=result["algorithm_used"]
    )

    db.session.add(saved)
    db.session.add(history_item)
    db.session.commit()

    return jsonify(result)


@api.get("/routes/history")
def history():
    history_items = RouteHistory.query.order_by(
        RouteHistory.created_at.desc()
    ).limit(20).all()

    return jsonify([h.to_dict() for h in history_items])


def seed_if_empty():
    if Vehicle.query.count() == 0:
        db.session.add_all([
            Vehicle(name="Quantum Truck 01"),
            Vehicle(name="Photon Van 02"),
            Vehicle(name="QAOA Cargo 03")
        ])

    if DeliveryPoint.query.count() == 0:
        db.session.add_all([
            DeliveryPoint(latitude=17.385, longitude=78.4867, priority=10),
            DeliveryPoint(latitude=17.414, longitude=78.45, priority=6),
            DeliveryPoint(latitude=17.43, longitude=78.55, priority=5),
            DeliveryPoint(latitude=17.36, longitude=78.53, priority=8)
        ])

    if TrafficZone.query.count() == 0:
        db.session.add_all([
            TrafficZone(latitude=17.404, longitude=78.49, intensity=0.9),
            TrafficZone(latitude=17.37, longitude=78.51, intensity=0.65)
        ])

    db.session.commit()