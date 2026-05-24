from itertools import permutations
from math import radians, sin, cos, sqrt, atan2
import requests


ORS_API_KEY = "eyJvcmciOiI1YjNjZTM1OTc4NTExMTAwMDFjZjYyNDgiLCJpZCI6IjhjODIzMDE0ZGM3YTRjNDY4YmNmMDBhZjVkY2FhN2RmIiwiaCI6Im11cm11cjY0In0="


def haversine(a, b):
    lat1, lon1 = radians(a["latitude"]), radians(a["longitude"])
    lat2, lon2 = radians(b["latitude"]), radians(b["longitude"])

    dlat = lat2 - lat1
    dlon = lon2 - lon1

    x = sin(dlat / 2) ** 2 + cos(lat1) * cos(lat2) * sin(dlon / 2) ** 2

    return 6371 * 2 * atan2(sqrt(x), sqrt(1 - x))


def traffic_penalty(point, zones):
    penalty = 0

    for z in zones:
        d = haversine(point, z)

        if d < 2.5:
            penalty += (2.5 - d) * z.get("intensity", 0.5) * 2

    return penalty


def get_real_road_distance(a, b):
    if not ORS_API_KEY:
        return haversine(a, b)

    url = "https://api.openrouteservice.org/v2/directions/driving-car"

    headers = {
        "Authorization": ORS_API_KEY,
        "Content-Type": "application/json"
    }

    body = {
        "coordinates": [
            [a["longitude"], a["latitude"]],
            [b["longitude"], b["latitude"]]
        ]
    }

    try:
        response = requests.post(url, json=body, headers=headers, timeout=8)
        data = response.json()

        distance_meters = data["routes"][0]["summary"]["distance"]
        return distance_meters / 1000

    except Exception:
        return haversine(a, b)


def route_distance(points, order, zones=None):
    zones = zones or []
    total = 0

    for i in range(len(order) - 1):
        current_point = points[order[i]]
        next_point = points[order[i + 1]]

        real_distance = get_real_road_distance(current_point, next_point)
        penalty = traffic_penalty(next_point, zones)

        total += real_distance + penalty

    return round(total, 3)


def classical_optimize(points, zones=None):
    n = len(points)

    if n <= 1:
        return list(range(n)), 0

    candidates = permutations(range(1, n)) if n <= 9 else [tuple(range(1, n))]

    best_order = None
    best_dist = float("inf")

    for perm in candidates:
        order = [0] + list(perm)
        dist = route_distance(points, order, zones)

        if dist < best_dist:
            best_order = order
            best_dist = dist

    return best_order, best_dist


def build_route_coordinates(points, order):
    route_coordinates = []

    for index in order:
        point = points[index]

        route_coordinates.append({
            "latitude": point["latitude"],
            "longitude": point["longitude"]
        })

    return route_coordinates
def get_real_route_geometry(points, order):
    if not ORS_API_KEY:
        return build_route_coordinates(points, order)

    ordered_points = [points[index] for index in order]

    coordinates = [
        [point["longitude"], point["latitude"]]
        for point in ordered_points
    ]

    url = "https://api.openrouteservice.org/v2/directions/driving-car/geojson"

    headers = {
        "Authorization": ORS_API_KEY,
        "Content-Type": "application/json"
    }

    body = {
        "coordinates": coordinates
    }

    try:
        response = requests.post(url, json=body, headers=headers, timeout=15)
        data = response.json()

        geometry = data["features"][0]["geometry"]["coordinates"]

        route_coordinates = [
            {
                "latitude": coord[1],
                "longitude": coord[0]
            }
            for coord in geometry
        ]

        return route_coordinates

    except Exception:
        return build_route_coordinates(points, order)