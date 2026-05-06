from flask import Flask, request, jsonify
from flask_cors import CORS
import mysql.connector
from dotenv import load_dotenv
import os

load_dotenv()

app = Flask(__name__)
CORS(app)

db = mysql.connector.connect(
    host=os.getenv("DB_HOST"),
    user=os.getenv("DB_USER"),
    password=os.getenv("DB_PASSWORD"),
    database=os.getenv("DB_NAME")
)

cursor = db.cursor(dictionary=True)

@app.route("/")
def home():
    return "Backend Running"

@app.route("/feedbacks", methods=["GET"])
def get_feedbacks():
    cursor.execute("SELECT * FROM feedbacks")
    result = cursor.fetchall()
    return jsonify(result)

@app.route("/feedback", methods=["POST"])
def add_feedback():
    data = request.json

    name = data["name"]
    feedback = data["feedback"]

    query = "INSERT INTO feedbacks(name, feedback) VALUES (%s, %s)"

    cursor.execute(query, (name, feedback))
    db.commit()

    return jsonify({
        "message": "Feedback Added"
    })

if __name__ == "__main__":
    app.run(debug=True)