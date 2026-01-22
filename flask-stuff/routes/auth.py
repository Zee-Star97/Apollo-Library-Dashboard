from flask import Blueprint, request, jsonify
from models.user import User
from extensions import db
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity
import hashlib


#Creating an authentication blueprint for reusability
auth_bp = Blueprint('auth', __name__)

@auth_bp.route('/register', methods=['POST'])
def register():
    data = request.get_json()
    hashed_pw = hashlib.sha256(data['password'].encode()).hexdigest()
    user = User(username=data['username'], email=data['email'], password=hashed_pw)
    db.session.add(user)
    db.session.commit()
    return jsonify(message='User registered'), 201

@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    hashed_pw = hashlib.sha256(data['password'].encode()).hexdigest()
    user = User.query.filter_by(email=data['email'], password=hashed_pw).first()
    if user:
        token = create_access_token(identity={'id': user.id, 'role': user.role})
        return jsonify(token=token)
    return jsonify(message='Invalid credentials'), 401

@auth_bp.route('/profile', methods=['GET'])
@jwt_required()
def profile():
    identity = get_jwt_identity()
    user = User.query.get(identity['id'])
    return jsonify(username=user.username, email=user.email,role=user.role)
