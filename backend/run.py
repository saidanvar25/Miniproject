from app import create_app

app = create_app()

if __name__ == "__main__":
 app.run(debug=True)



# from flask import Flask
# from flask_cors import CORS

# def create_app():
#     app = Flask(__name__)
#     CORS(app)  # Allow all origins (you can restrict later)
#     ...
#     return app
