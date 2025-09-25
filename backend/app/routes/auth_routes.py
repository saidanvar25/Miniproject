# from flask import Blueprint, request, jsonify
# from werkzeug.security import check_password_hash
# from flask_jwt_extended import create_access_token
# from app.models import User
# from app import db

# auth_bp = Blueprint('auth', __name__)

# @auth_bp.route('/login', methods=['POST'])
# def login():
#     data = request.get_json()

#     username = data.get("username")
#     password = data.get("password")

#     if not username or not password:
#         return jsonify({"error": "Username and password required"}), 400

#     user = User.query.filter_by(username=username).first()
#     if not user:
#         return jsonify({"error": "Invalid username or password"}), 401

#     if not check_password_hash(user.password_hash, password):
#         return jsonify({"error": "Invalid username or password"}), 401

#     access_token = create_access_token(identity={"id": user.id, "role": user.role})

#     return jsonify({
#         "message": "Login successful",
#         "access_token": access_token,
#         "role": user.role
#     }), 200


from flask import Blueprint, request, jsonify
from app import db
from app.models import User,ReliefCamp
from flask_jwt_extended import create_access_token
from datetime import timedelta

auth_bp = Blueprint('auth', __name__)

# Register (user creation)
@auth_bp.route('/register', methods=['POST'])
def register():
    data = request.get_json()
    email = data.get('email')
    username = data.get('username')
    password = data.get('password')

    if not username or not email or not password:
        return jsonify({"error": "Username, email and password required"}), 400

    if User.query.filter((User.username == username) | (User.email == email)).first():
        return jsonify({"error": "Username or Email already exists"}), 400

    new_user = User(username=username, email=email, role="user")
    new_user.set_password(password)

    db.session.add(new_user)
    db.session.commit()

    return jsonify({"message": "User registered successfully"}), 201


# Login
from flask_jwt_extended import create_access_token

@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    username = data.get('username')
    password = data.get('password')

    user = User.query.filter_by(username=username).first()

    if user and user.check_password(password):
        # identity should be a string or int
        access_token = create_access_token(identity=str(user.id), expires_delta=timedelta(hours=1))


        response = {
            "access_token": access_token,
            "role": user.role
        }

        # If camp manager, attach camp_id
        if user.role == "camp_manager" and user.camps:
            response["camp_id"] = user.camps[0].id

        return jsonify(response), 200

    return jsonify({"error": "Invalid username or password"}), 401
