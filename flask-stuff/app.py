#Importing necessary libraries and modules
from flask import Flask
from flask_cors import CORS
from flasgger import Swagger
from extensions import db
from flask_jwt_extended import JWTManager
from routes.auth import auth_bp
from routes.inventory import inventory_bp
from seed import seed_categories, seed_books

#Configuring the app setup
app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///library.db'
app.config['JWT_SECRET_KEY'] = 'bananas'
Swagger(app)
CORS(app)

#Initialising the database and token managers
db.init_app(app)
jwt = JWTManager(app)



app.register_blueprint(auth_bp, url_prefix='/api/auth')
app.register_blueprint(inventory_bp, url_prefix='/api/inventory')

if __name__ == '__main__':

 with app.app_context():
    db.create_all()
    seed_categories()
    seed_books()
 app.run(debug=True)