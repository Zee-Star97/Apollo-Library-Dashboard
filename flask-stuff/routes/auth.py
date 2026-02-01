from flask import Blueprint, request, jsonify
from models.user import User
from extensions import db
from sqlalchemy.exc import IntegrityError
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity
from werkzeug.security import generate_password_hash, check_password_hash
import datetime


#Creating an authentication blueprint for reusability
auth_bp = Blueprint('auth', __name__)


#Creating a function for logging actions
def log_activity(user_id, action_description):
    timestamp = datetime.datetime.now().strftime("%d-%m-%Y, %H:%M:%S")
    log_entry = f"[{timestamp}] User ID: {user_id} | Action: {action_description}\n"
    
    #Try block to save data to a log file
    try:
      with open("./instance/log.txt", "a") as f:
        f.write(log_entry)
    except Exception as e:
      print(f"Error writing to log: {e}")


#Creating the route to register users, requiring their username, email, and password
@auth_bp.route('/register', methods=['POST'])
def register():
    #YAML for flasgger
    """
    Register a new user.
    ---
    tags:
      - Authentication
    parameters:
      - name: body
        in: body
        required: true
        schema:
            required:
                - username
                - email
                - password
            properties:
                username:
                    type: string
                    description: Unique username for the account
                    example: "user1"
                email:
                    type: string
                    format: email
                    description: Unique email address
                    example: "user1@example.com"
                password:
                    type: string
                    format: password
                    description: The user's password 
                    example: "securepass1"
                role:
                    type: string
                    description: The user's role (Default is user)
                    example: "user"
    responses:
      201:
        description: User successfully registered.
        schema:
          properties:
            message:
              type: string
              example: "User registered"
      409:
        description: Integrity Error - Username or email already in use.
        schema:
          properties:
            message:
              type: string
              example: "Error: Username or email already in use"
    """
    #Passing the entered data
    data = request.get_json()

    #Stripping the data to make it clean
    data = {k: (v.strip() if isinstance(v, str) else v) for k, v in data.items()}

    #Changing role to default if not provided
    role = data.get('role') or 'user'

    #Validating that the role is correct
    if role not in ['user', 'librarian']:
      return jsonify(message="Invalid role. Must be 'user' or 'librarian'"), 400

    #Hashing the user's password before it gets stored on the server
    hashed_pw = generate_password_hash(data['password'])

    #Creating the user's model entry
    user = User(username=data['username'], email=data['email'], password=hashed_pw, role=role)

    try:
      #Adding user to database and returning success
      db.session.add(user)
      db.session.commit()
      return jsonify(message='User registered'), 201
    except IntegrityError:
      #If there is an error due to existing credentials, rollback and pass error
      db.session.rollback()
      return jsonify(message="Error: Username or email already in use"), 409


#Creating a login route that takes users' email and password to verify
@auth_bp.route('/login', methods=['POST'])
def login():
    """
    Login an existing user.
    ---
    tags:
      - Authentication
    parameters:
      - name: body
        in: body
        required: true
        schema:
            required:
                - email
                - password
            properties:
                email:
                    type: string
                    description: The email address for the account
                    example: "user1@example.com"
                password:
                    type: string
                    format: password
                    description: The password for the user's account
                    example: "securepass1"
    responses:
        200:
            description: Login successful
            schema:
                properties:
                    token:
                        type: string
                        example: "token: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
        401:
            description: Invalid Credentials.
            schema:
                properties:
                    message:
                        type: string
                        example: "Email or password is incorrect"
        400:
            description: Credentials Incomplete.
            schema:
                properties:
                    message:
                        type: string
                        example: "Email or password was not provided"
    """
    #Recording given data
    data = request.get_json()

    #Stripping the data clean
    if data:
      data = {k: (v.strip() if isinstance(v, str) else v) for k, v in data.items()}

    #Making sure both inputs are given
    if data.get('email') and data.get('password'):

        #Retrieving user details
        user = User.query.filter_by(email=data['email']).first()

        #Validating that the provided password matches stored password through hashes
        if user and check_password_hash(user.password, data['password']):
            
            #Creating the Authorisation Access Token for the user
            token = create_access_token(identity=str(user.id), additional_claims={'role': str(user.role)})

            #Logging the user action
            log_activity(user.id, "User logged in.")
            return jsonify(token=token), 200
        
        #Returning an error code if credentials are not correct
        return jsonify(message='Invalid credentials'), 401
    
    #Returning a different error if credentials were not both provided
    return jsonify(message="Credentials Incomplete"), 400


#Creating a route that allows users to retrieve their own profile data
@auth_bp.route('/profile', methods=['GET'])
@jwt_required()
def profile():
    """
    Get current user profile
    ---
    tags:
      - Authentication
    parameters:
      - name: Authorization
        in: header
        type: string
        required: true
        description: 'Header token required for access. Format: Bearer (token)'
    responses:
      200:
        description: User profile retrieved successfully
        schema:
          properties:
            username:
              type: string
              example: user1
            email:
              type: string
              example: user1@example.com
            role:
              type: string
              example: user
      404:
        description: User not found
        schema:
          type: string
          example: User not found
      401:
        description: Missing or invalid token
    """
    #Retrieving user details
    user_id = get_jwt_identity()
    user = User.query.get(user_id)

    #Returning error code if no user found
    if not user:
        return jsonify("User not found"), 404
    
    # A conditional parameter that prevents double logging during login procedure
    should_log = request.args.get('log') == 'true'
    if should_log:
      log_activity(user_id, "User accessed profile")

    #Returning the user's details for the profile
    return jsonify(username=user.username, email=user.email,role=user.role), 200
