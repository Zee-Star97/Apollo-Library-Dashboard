from flask import Blueprint, request, jsonify
from models.user import User
from extensions import db
from sqlalchemy.exc import IntegrityError
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity
import hashlib


#Creating an authentication blueprint for reusability
auth_bp = Blueprint('auth', __name__)

@auth_bp.route('/register', methods=['POST'])
def register():
    data = request.get_json()
    hashed_pw = hashlib.sha256(data['password'].encode()).hexdigest()
    user = User(username=data['username'], email=data['email'], password=hashed_pw)
    try:
        db.session.add(user)
        db.session.commit()
        return jsonify(message='User registered'), 201
    except IntegrityError:
        db.session.rollback()
        return jsonify(message="Error: Username or email already in use")


@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    if data.get('email') and data.get('password'):
        hashed_pw = hashlib.sha256(data['password'].encode()).hexdigest()
        user = User.query.filter_by(email=data['email'], password=hashed_pw).first()
        if user:
            token = create_access_token(identity=str(user.id), additional_claims={'role': str(user.role)})
            return jsonify(token=token)
        return jsonify(message='Invalid credentials'), 401
    return jsonify(message="Credentials Incomplete"), 400

@auth_bp.route('/profile', methods=['GET'])
@jwt_required()
def profile():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)

    if not user:
        return jsonify("User not found"), 404
    return jsonify(username=user.username, email=user.email,role=user.role)
