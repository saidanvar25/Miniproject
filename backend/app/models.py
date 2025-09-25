from . import db
from datetime import datetime
from flask_bcrypt import generate_password_hash, check_password_hash

# Role based login
class User(db.Model):
    __tablename__ = 'users'
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(50), unique=True, nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False) 
    password_hash = db.Column(db.String(255), nullable=False)
    role = db.Column(db.String(20), nullable=False)  # admin, camp_manager, user
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    camps = db.relationship("ReliefCamp", backref="manager", lazy=True)

    def set_password(self, password):
        self.password_hash = generate_password_hash(password).decode('utf-8')

    def check_password(self, password):
        return check_password_hash(self.password_hash, password)

    def __repr__(self):
        return f"<User {self.username} - {self.role}>"

# Relief camp table
class ReliefCamp(db.Model):
    __tablename__ = 'relief_camps'
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    location = db.Column(db.String(255), nullable=False)
    capacity = db.Column(db.Integer, nullable=False, default=0)
    current_occupancy = db.Column(db.Integer, default=0)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    # New: Link camp to its manager (user_id with role='camp_manager')
    manager_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)



# Resource request table
class ResourceRequest(db.Model):
    __tablename__ = 'resource_requests'
    id = db.Column(db.Integer, primary_key=True)
    camp_id = db.Column(db.Integer, db.ForeignKey('relief_camps.id'), nullable=False)
    resource_type = db.Column(db.String(50), nullable=False)  # food, water, medicine
    quantity = db.Column(db.Integer, nullable=False)
    status = db.Column(db.String(20), default='Pending')  # Pending, Approved, Rejected
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    # New: Relationship to relief camp
    camp = db.relationship('ReliefCamp', backref='resource_requests', lazy=True)



# Notification table
class Notification(db.Model):
    __tablename__ = "notifications"
    id = db.Column(db.Integer, primary_key=True)
    camp_id = db.Column(db.Integer, db.ForeignKey("relief_camps.id"), nullable=False)  # camp that posts
    message = db.Column(db.String(255), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    is_read = db.Column(db.Boolean, default=False)

    # Relationship back to camp
    camp = db.relationship("ReliefCamp", backref="notifications", lazy=True)


class Resource(db.Model):
    __tablename__ = "resources"
    id = db.Column(db.Integer, primary_key=True)
    notification_id = db.Column(db.Integer, db.ForeignKey("notifications.id"), nullable=False)
    type = db.Column(db.String(100), nullable=False)   # food, water, blankets, etc.
    quantity = db.Column(db.Integer, nullable=False)

    # Relationship back to notification
    notification = db.relationship("Notification", backref="resources", lazy=True)
