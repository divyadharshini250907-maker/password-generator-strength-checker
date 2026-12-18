from flask import Flask, render_template, request, jsonify
import random
import string

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")


@app.route("/generate", methods=["POST"])
def generate():
    data = request.json
    length = int(data.get("length", 12))

    characters = string.ascii_lowercase

    if data.get("uppercase"):
        characters += string.ascii_uppercase
    if data.get("digits"):
        characters += string.digits
    if data.get("symbols"):
        characters += "!@#$%^&*"

    if length < 4 or length > 64:
        return jsonify({"error": "Length must be between 4 and 64"}), 400

    password = ''.join(random.choice(characters) for _ in range(length))

    return jsonify({"password": password})


@app.route("/check", methods=["POST"])
def check():
    password = request.json.get("password", "")
    score = 0
    tips = []

    if len(password) >= 8:
        score += 25
    else:
        tips.append("Use at least 8 characters.")

    if any(c.isupper() for c in password):
        score += 25
    else:
        tips.append("Add uppercase letters.")

    if any(c.isdigit() for c in password):
        score += 25
    else:
        tips.append("Add numbers.")

    if any(c in "!@#$%^&*" for c in password):
        score += 25
    else:
        tips.append("Add special symbols.")

    if password.lower() in ["password", "12345678", "qwerty"]:
        score = 0
        tips.append("Avoid common weak passwords.")

    rating = "Strong" if score >= 75 else "Moderate" if score >= 50 else "Weak"

    return jsonify({
        "score": score,
        "rating": rating,
        "tips": tips
    })


if __name__ == "__main__":
    app.run(debug=True)

 