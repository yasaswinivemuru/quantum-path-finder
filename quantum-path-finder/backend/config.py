import os
BASE_DIR = os.path.abspath(os.path.dirname(__file__))
SQLALCHEMY_DATABASE_URI = os.getenv('DATABASE_URL', 'sqlite:///' + os.path.join(BASE_DIR, 'quantum_path_finder.db'))
SQLALCHEMY_TRACK_MODIFICATIONS = False
