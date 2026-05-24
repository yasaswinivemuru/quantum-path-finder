from flask import Flask
from flask_cors import CORS
from database import init_db
from routes import api
import config

def create_app():
    app = Flask(__name__)
    app.config.from_object(config)
    CORS(app, resources={r'/api/*': {'origins': '*'}})
    init_db(app)
    app.register_blueprint(api)
    return app

app = create_app()

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
