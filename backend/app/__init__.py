# from flask import Flask
# from flask_sqlalchemy import SQLAlchemy
# from flask_migrate import Migrate
# from flask_cors import CORS
# from flask_jwt_extended import JWTManager
# from dotenv import load_dotenv


# db = SQLAlchemy()
# migrate = Migrate()
# jwt = JWTManager()  # NEW

# def create_app():
#     load_dotenv()
#     app = Flask(__name__)
#     app.config.from_object('config.Config')

#     CORS(app)
#     db.init_app(app)
#     migrate.init_app(app, db)
#     jwt.init_app(app)  # NEW

#     from . import models

#     from .routes.admin_routes import admin_bp
#     from .routes.camp_routes import camp_bp
#     from .routes.user_routes import user_bp
#     from .routes.auth_routes import auth_bp  # NEW

#     app.register_blueprint(admin_bp, url_prefix='/api/admin')
#     app.register_blueprint(camp_bp, url_prefix='/api/camp')
#     app.register_blueprint(user_bp, url_prefix='/api/user')
#     app.register_blueprint(auth_bp, url_prefix='/api/auth')  # NEW

#     return app


from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from flask_migrate import Migrate
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from flask_mail import Mail
from dotenv import load_dotenv
import os

# Initialize extensions
db = SQLAlchemy()
migrate = Migrate()
jwt = JWTManager()
mail = Mail()  # ✅ Flask-Mail instance


def create_app():
    load_dotenv()  # ✅ Load environment variables

    app = Flask(__name__)
    app.config.from_object('config.Config')

    # Optional: Load mail config from .env manually
    app.config["MAIL_SERVER"] = os.getenv("MAIL_SERVER", "smtp.gmail.com")
    app.config["MAIL_PORT"] = int(os.getenv("MAIL_PORT", 587))
    app.config["MAIL_USE_TLS"] = os.getenv("MAIL_USE_TLS", "True") == "True"
    app.config["MAIL_USERNAME"] = os.getenv("MAIL_USERNAME")
    app.config["MAIL_PASSWORD"] = os.getenv("MAIL_PASSWORD")
    app.config["MAIL_DEFAULT_SENDER"] = os.getenv("MAIL_DEFAULT_SENDER")

    # Initialize extensions
    CORS(app)
    CORS(app, resources={r"/api/*": {"origins": "*"}}, supports_credentials=True)
    db.init_app(app)
    migrate.init_app(app, db)
    jwt.init_app(app)
    mail.init_app(app)  # ✅ Initialize Flask-Mail

    # Import models
    from . import models

    # Register blueprints
    from .routes.admin_routes import admin_bp
    from .routes.camp_routes import camp_bp
    from .routes.user_routes import user_bp
    from .routes.auth_routes import auth_bp

    app.register_blueprint(admin_bp, url_prefix='/api/admin')
    app.register_blueprint(camp_bp, url_prefix='/api/camp')
    app.register_blueprint(user_bp, url_prefix='/api/user')
    app.register_blueprint(auth_bp, url_prefix='/api/auth')

    return app
