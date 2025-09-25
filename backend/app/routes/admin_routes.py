
from flask import Blueprint, request, jsonify
from app import db
from app.models import User
from flask_bcrypt import generate_password_hash

admin_bp = Blueprint('admin_bp', __name__)

@admin_bp.route('/create-admin', methods=['POST'])
def create_admin():
    data = request.json
    username = data.get('username')
    password = data.get('password')

    if User.query.filter_by(username=username).first():
        return jsonify({"message": "Admin already exists"}), 400

    new_admin = User(
        username=username,
        password_hash=generate_password_hash(password).decode('utf-8'),
        role="admin"
    )
    db.session.add(new_admin)
    db.session.commit()

    return jsonify({"message": "Admin created successfully"})


from flask import Blueprint, request, jsonify
from app import db
from app.models import User, ReliefCamp

admin_bp = Blueprint("admin", __name__, url_prefix="/api/admin")

@admin_bp.route("/add-camp", methods=["POST"])
def add_camp():
    try:
        data = request.get_json()

        name = data.get("name")
        location = data.get("location")
        capacity = data.get("capacity")
        manager_username = data.get("manager_username")
        manager_password = data.get("manager_password")

        # Validate
        if not all([name, location, capacity, manager_username, manager_password]):
            return jsonify({"error": "All fields are required"}), 400

        # Check if username exists
        existing_user = User.query.filter_by(username=manager_username).first()
        if existing_user:
            return jsonify({"error": "Camp manager username already exists"}), 400

        # Create camp manager user
        manager = User(username=manager_username, role="camp_manager")
        manager.set_password(manager_password)
        db.session.add(manager)
        db.session.commit()  # commit first to get manager.id

        # Create relief camp
        camp = ReliefCamp(
            name=name,
            location=location,
            capacity=int(capacity),
            manager_id=manager.id
        )
        db.session.add(camp)
        db.session.commit()

        return jsonify({"message": "Relief camp added successfully"}), 201

    except Exception as e:
        print("Error:", e)
        return jsonify({"error": "Something went wrong"}), 500






from flask_jwt_extended import jwt_required, get_jwt_identity
from app.models import User, Notification, Resource, ReliefCamp
from app import db
from flask import jsonify

@admin_bp.route("/camps", methods=["GET"])
@jwt_required()
def get_all_camps():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)

    if not user or user.role != "admin":
        return jsonify({"error": "Unauthorized"}), 403

    camps = ReliefCamp.query.all()
    result = []
    for camp in camps:
        manager = User.query.get(camp.manager_id)
        result.append({
            "id": camp.id,
            "name": camp.name,
            "location": camp.location,
            "capacity": camp.capacity,
            "current_occupancy": camp.current_occupancy,
            "manager": {
                "username": manager.username if manager else None,
                "email": manager.email if manager else None
            }
        })

    return jsonify(result), 200


from flask_jwt_extended import jwt_required, get_jwt_identity
from app.models import ResourceRequest, ReliefCamp, User

@admin_bp.route("/resource-requests", methods=["GET"])
@jwt_required()
def get_resource_requests():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)

    if not user or user.role != "admin":
        return jsonify({"error": "Unauthorized"}), 403

    camps = ReliefCamp.query.all()
    result = []

    for camp in camps:
        requests = ResourceRequest.query.filter_by(camp_id=camp.id).all()
        if not requests:
            continue

        result.append({
            "camp_id": camp.id,
            "camp_name": camp.name,
            "camp_location": camp.location,
            "manager_name": camp.manager.username if camp.manager else None,
            "manager_email": camp.manager.email if camp.manager else None,
            "resources": [
                {
                    "type": r.resource_type,
                    "quantity": r.quantity,
                    "status": r.status,
                    "created_at": r.created_at
                } for r in requests
            ]
        })

    return jsonify(result), 200



# request accepting or rejecting
from flask import request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app import db
from app.models import User, ResourceRequest


# Bulk approve/reject all requests of a camp
@admin_bp.route("/resource-requests/camp/<int:camp_id>", methods=["PUT"])
@jwt_required()
def update_camp_requests(camp_id):
    user_id = get_jwt_identity()
    admin = User.query.get(user_id)

    if not admin or admin.role != "admin":
        return jsonify({"error": "Unauthorized"}), 403

    data = request.get_json()
    status = data.get("status")

    if status not in ["Approved", "Rejected"]:
        return jsonify({"error": "Invalid status"}), 400

    # Update all pending requests of this camp
    requests = ResourceRequest.query.filter_by(camp_id=camp_id).all()
    if not requests:
        return jsonify({"error": "No requests found for this camp"}), 404

    for req in requests:
        req.status = status

    db.session.commit()

    return jsonify({"message": f"All requests for camp {camp_id} marked as {status}"}), 200
