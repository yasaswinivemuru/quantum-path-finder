from datetime import datetime
from database import db

class Vehicle(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(80), nullable=False)
    status = db.Column(db.String(30), default='active')
    fuel_capacity = db.Column(db.Float, default=60.0)
    current_location = db.Column(db.String(120), default='17.385,78.4867')
    def to_dict(self): return {'id': self.id, 'name': self.name, 'status': self.status, 'fuel_capacity': self.fuel_capacity, 'current_location': self.current_location}

class DeliveryPoint(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    latitude = db.Column(db.Float, nullable=False)
    longitude = db.Column(db.Float, nullable=False)
    priority = db.Column(db.Integer, default=5)
    def to_dict(self): return {'id': self.id, 'latitude': self.latitude, 'longitude': self.longitude, 'priority': self.priority}

class TrafficZone(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    latitude = db.Column(db.Float, nullable=False)
    longitude = db.Column(db.Float, nullable=False)
    intensity = db.Column(db.Float, default=0.5)
    def to_dict(self): return {'id': self.id, 'latitude': self.latitude, 'longitude': self.longitude, 'intensity': self.intensity}

class OptimizedRoute(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    route_data = db.Column(db.Text, nullable=False)
    optimization_score = db.Column(db.Float, default=0.0)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    def to_dict(self): return {'id': self.id, 'route_data': self.route_data, 'optimization_score': self.optimization_score, 'created_at': self.created_at.isoformat()}

class RouteHistory(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    distance = db.Column(db.Float, default=0.0)
    fuel_saved = db.Column(db.Float, default=0.0)
    algorithm_used = db.Column(db.String(120), default='Hybrid QAOA')
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    def to_dict(self): return {'id': self.id, 'distance': self.distance, 'fuel_saved': self.fuel_saved, 'algorithm_used': self.algorithm_used, 'created_at': self.created_at.isoformat()}
