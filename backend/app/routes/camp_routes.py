

from flask import Blueprint, request, jsonify
from app import db
from app.models import ReliefCamp, User,Notification, Resource,ResourceRequest
from flask_jwt_extended import jwt_required, get_jwt_identity

camp_bp = Blueprint("camp", __name__)

@camp_bp.route("/add", methods=["POST"])
def add_camp():
    data = request.get_json()

    camp_name = data.get("name")
    location = data.get("location")
    capacity = data.get("capacity")
    manager_username = data.get("manager_username")
    manager_password = data.get("manager_password")
    manager_email = data.get("manager_email")

    if not all([camp_name, location, capacity, manager_username, manager_password, manager_email]):
        return jsonify({"error": "All fields are required"}), 400

    # Create Camp Manager User
    if User.query.filter((User.username == manager_username) | (User.email == manager_email)).first():
        return jsonify({"error": "Username or email already exists"}), 400

    manager = User(username=manager_username, email=manager_email, role="camp_manager")
    manager.set_password(manager_password)
    db.session.add(manager)
    db.session.commit()

    # Create Camp linked to Manager
    new_camp = ReliefCamp(
        name=camp_name,
        location=location,
        capacity=capacity,
        manager_id=manager.id
    )
    db.session.add(new_camp)
    db.session.commit()

    return jsonify({"message": "Camp and manager created successfully"}), 201



#send notifications

@camp_bp.route("/notifications", methods=["GET"])
@jwt_required()
def get_notifications():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)

    if not user or user.role != "camp_manager" or not user.camps:
        return jsonify({"error": "Unauthorized"}), 403

    current_camp_id = user.camps[0].id

    notifications = Notification.query.filter(Notification.camp_id != current_camp_id).all()

    result = []
    for n in notifications:
        camp = ReliefCamp.query.get(n.camp_id)
        manager = camp.manager if camp else None

        result.append({
            "id": n.id,
            "message": n.message,
            "created_at": n.created_at,
            "resources": [{"type": r.type, "quantity": r.quantity} for r in n.resources],
            "camp": {
                "name": camp.name if camp else None,
                "location": camp.location if camp else None,
            },
            "manager_email": manager.email if manager else None,   # ✅ include manager email
        })


    return jsonify(result), 200




#notify

from flask_mail import Message
from app import db, mail
from app.models import User, Notification, Resource, ReliefCamp
from flask_jwt_extended import jwt_required, get_jwt_identity

@camp_bp.route("/notify", methods=["POST"])
@jwt_required()
def create_notification():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)

    if not user or user.role != "camp_manager" or not user.camps:
        return jsonify({"error": "Unauthorized"}), 403

    camp = user.camps[0]   # ✅ full camp object (has id, name, location, etc.)
    camp_id = camp.id

    data = request.get_json()
    message = data.get("message")
    resources = data.get("resources", [])

    if not message:
        return jsonify({"error": "Message is required"}), 400

    # Create notification
    notification = Notification(camp_id=camp_id, message=message)
    db.session.add(notification)
    db.session.flush()

    for res in resources:
        if "type" in res and "quantity" in res:
            db.session.add(Resource(
                notification_id=notification.id,
                type=res["type"],
                quantity=res["quantity"]
            ))

    db.session.commit()

    # 📧 Send email to all other camp managers
    other_managers = User.query.filter(User.role == "camp_manager", User.id != user.id).all()

    if other_managers:
        for manager in other_managers:
            try:
                msg = Message(
                    subject="🚨 New Resource Notification",
                    recipients=[manager.email],
                    body=f"""
Hello {manager.username},

A new resource notification has been posted.

📍 From Camp: {camp.name}, {camp.location}
👤 Sent by: {user.username} ({user.email})

Message:
{message}

Resources:
{chr(10).join([f"- {res['type']} (x{res['quantity']})" for res in resources])}

Regards,
Disaster Relief Coordination System
                    """
                )
                mail.send(msg)
            except Exception as e:
                print(f"Error sending email to {manager.email}: {e}")

    return jsonify({"message": "Notification sent successfully and emails delivered!"}), 201




from flask import request, jsonify
from app import db
from app.models import Notification, Resource, User
from flask_jwt_extended import jwt_required, get_jwt_identity


# ✅ Get all notifications created by the logged-in camp manager
@camp_bp.route("/my-notifications", methods=["GET"])
@jwt_required()
def my_notifications():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)

    if not user or user.role != "camp_manager" or not user.camps:
        return jsonify({"error": "Unauthorized"}), 403

    camp_id = user.camps[0].id
    notifications = Notification.query.filter_by(camp_id=camp_id).all()

    result = []
    for n in notifications:
        result.append({
            "id": n.id,
            "message": n.message,
            "created_at": n.created_at,
            "resources": [{"id": r.id, "type": r.type, "quantity": r.quantity} for r in n.resources]
        })

    return jsonify(result), 200


# ✅ Update notification
@camp_bp.route("/notifications/<int:notification_id>", methods=["PUT"])
@jwt_required()
def update_notification(notification_id):
    user_id = get_jwt_identity()
    user = User.query.get(user_id)

    if not user or user.role != "camp_manager" or not user.camps:
        return jsonify({"error": "Unauthorized"}), 403

    camp_id = user.camps[0].id
    notification = Notification.query.get_or_404(notification_id)

    if notification.camp_id != camp_id:
        return jsonify({"error": "You can only update your own camp's notifications"}), 403

    data = request.get_json()
    notification.message = data.get("message", notification.message)

    # Update resources
    if "resources" in data:
        Resource.query.filter_by(notification_id=notification.id).delete()
        for res in data["resources"]:
            db.session.add(Resource(
                notification_id=notification.id,
                type=res["type"],
                quantity=res["quantity"]
            ))

    db.session.commit()
    return jsonify({"message": "Notification updated successfully!"}), 200


# ✅ Delete notification
@camp_bp.route("/notifications/<int:notification_id>", methods=["DELETE"])
@jwt_required()
def delete_notification(notification_id):
    user_id = get_jwt_identity()
    user = User.query.get(user_id)

    if not user or user.role != "camp_manager" or not user.camps:
        return jsonify({"error": "Unauthorized"}), 403

    camp_id = user.camps[0].id
    notification = Notification.query.get_or_404(notification_id)

    if notification.camp_id != camp_id:
        return jsonify({"error": "You can only delete your own camp's notifications"}), 403

    db.session.delete(notification)
    db.session.commit()
    return jsonify({"message": "Notification deleted successfully!"}), 200




#deleting. a camp by an admin

from flask import Blueprint, jsonify, request
from app import db
from app.models import ReliefCamp
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.models import User

admin_bp = Blueprint("admin", __name__)

# ✅ Delete a camp
@admin_bp.route("/camps/<int:camp_id>", methods=["DELETE"])
@jwt_required()
def delete_camp(camp_id):
    user_id = get_jwt_identity()
    user = User.query.get(user_id)

    if not user or user.role != "admin":
        return jsonify({"error": "Unauthorized"}), 403

    camp = ReliefCamp.query.get(camp_id)
    if not camp:
        return jsonify({"error": "Camp not found"}), 404

    db.session.delete(camp)
    db.session.commit()

    return jsonify({"message": f"Camp {camp.name} deleted successfully"}), 200





from flask import request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.models import db, User, ReliefCamp, ResourceRequest

@camp_bp.route("/resource-requests", methods=["POST"])
@jwt_required()
def create_resource_request():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)

    if not user or user.role != "camp_manager" or not user.camps:
        return jsonify({"error": "Unauthorized"}), 403

    camp = user.camps[0]
    data = request.get_json()
    resources = data.get("resources", [])

    if not resources or not isinstance(resources, list):
        return jsonify({"error": "At least one resource is required"}), 400

    for res in resources:
        if "type" in res and "quantity" in res:
            req = ResourceRequest(
                camp_id=camp.id,
                resource_type=res["type"],
                quantity=res["quantity"],
                status="Pending"
            )
            db.session.add(req)

    db.session.commit()
    return jsonify({"message": "Resource requests submitted successfully!"}), 201




# camp manger request log
@camp_bp.route("/resource-requestslog", methods=["GET"])
@jwt_required()
def get_my_resource_requests():
    user_id = get_jwt_identity()
    user = User.query.get(user_id)

    if not user or user.role != "camp_manager" or not user.camps:
        return jsonify({"error": "Unauthorized"}), 403

    camp = user.camps[0]
    requests = ResourceRequest.query.filter_by(camp_id=camp.id).all()

    result = []
    for req in requests:
        result.append({
            "id": req.id,
            "type": req.resource_type,
            "quantity": req.quantity,
            "status": req.status,
            "created_at": req.created_at
        })

    return jsonify(result), 200