# Quantum Path Finder – Quantum Path Planning for Delivery Vehicles

A hackathon-level futuristic logistics fleet optimization app using React, Flask, SQLite, Leaflet maps, animated truck simulation, traffic-aware routing, and a hybrid QAOA/QUBO quantum optimization layer.

## Features

- Futuristic glassmorphism cyberpunk UI
- Three.js quantum particle background
- Interactive Leaflet map
- Add dynamic delivery points by clicking on the map
- Animated truck moving across optimized route
- Mock heavy traffic zones with congestion penalties
- Dashboard with fleet analytics and charts
- Quantum panel with QUBO matrix, algorithm metrics, and PDF export
- Flask REST APIs
- SQLite database with PostgreSQL-ready config
- Qiskit/qiskit-optimization compatible quantum optimizer with fallback logic

## Architecture

```text
React + Vite Frontend
        |
        | Axios REST API
        v
Python Flask Backend
        |
        | SQLAlchemy ORM
        v
SQLite Database
        |
        v
Hybrid Optimizer: Classical Exact Search + QAOA-ready QUBO + Quantum-inspired fallback
```

## Folder Structure

```text
quantum-path-finder/
├── frontend/
│   ├── src/
│   │   ├── animations/QuantumBackground.jsx
│   │   ├── components/MapOptimizer.jsx
│   │   ├── components/MetricCard.jsx
│   │   ├── components/Sidebar.jsx
│   │   ├── pages/Dashboard.jsx
│   │   ├── pages/Landing.jsx
│   │   ├── pages/QuantumPanel.jsx
│   │   ├── services/api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── vite.config.js
│   └── index.html
├── backend/
│   ├── app.py
│   ├── config.py
│   ├── database.py
│   ├── models.py
│   ├── optimizer.py
│   ├── quantum_optimizer.py
│   ├── routes.py
│   └── requirements.txt
└── README.md
```

## Backend Setup

```bash
cd backend
python -m venv venv
venv\Scripts\activate     # Windows
# source venv/bin/activate # Mac/Linux
pip install -r requirements.txt
python app.py
```

Backend runs on:

```text
http://127.0.0.1:5000
```

Health check:

```text
GET http://127.0.0.1:5000/api/health
```

## Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

## API Documentation

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/health | Backend health check |
| GET | /api/vehicles | Get vehicles |
| POST | /api/vehicles | Add vehicle |
| GET | /api/delivery-points | Get delivery points |
| POST | /api/delivery-points | Add delivery point |
| GET | /api/traffic-zones | Get traffic zones |
| POST | /api/traffic-zones | Add traffic zone |
| POST | /api/optimize-route | Run hybrid quantum route optimization |
| GET | /api/routes/history | Get route optimization history |

## Quantum Algorithm Explanation

The backend converts route distances into a QUBO-style matrix. It attempts to use `qiskit-optimization` to create a quantum optimization model. For local reliability, the system includes a quantum-inspired fallback and an exact classical fallback for small routes. The API returns:

- optimized_route
- classical_route
- optimized_distance
- classical_distance
- fuel_saved
- time_saved
- optimization_score
- algorithm_used
- circuit_depth
- number_of_qubits
- backend_used
- qubo_matrix
- quantum_execution_time

## Database Tables

- vehicles
- delivery_points
- traffic_zones
- optimized_routes
- route_history

SQLite database is generated automatically after running the backend.

## VS Code Steps

1. Open the `quantum-path-finder` folder in VS Code.
2. Open one terminal for backend.
3. Run backend setup commands.
4. Open second terminal for frontend.
5. Run frontend setup commands.
6. Visit `http://localhost:5173`.

## GitHub Push Commands

```bash
git init
git add .
git commit -m "Initial commit - Quantum Path Finder"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/quantum-path-finder.git
git push -u origin main
```

## Notes

- If Qiskit installation is slow, the app still has fallback optimization logic.
- Keep backend running before clicking Start Optimization.
- The frontend uses a Vite proxy, so `/api` connects to Flask automatically.
