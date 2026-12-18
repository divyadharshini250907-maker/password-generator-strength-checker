# 🔐 SecureKey – Password Generator & Strength Checker

A simple and professional web-based password generator and strength checker built using **Python, Flask, HTML, CSS, and JavaScript**.

## 🚀 Project Overview

SecureKey helps users generate random passwords and evaluate password strength through a simple, user-friendly interface.

## ✨ Features

### 🔑 Password Generator
- Generate random passwords.
- Customize password length (4–64 characters).
- Include uppercase letters.
- Include numbers.
- Include special characters.
- Copy generated passwords from the input field.

### 🛡️ Password Strength Checker
- Check password strength.
- Calculate a strength score out of 100.
- Display Weak, Moderate, or Strong ratings.
- Provide suggestions to improve password strength.
- Identify selected common weak passwords.

## 🛠️ Technologies Used

- **Python** – Backend programming
- **Flask** – Web framework
- **HTML5** – Webpage structure
- **CSS3** – Styling and responsive design
- **JavaScript** – Interactive functionality

## 📁 Project Structure

```text
password-generator/
│
├── app.py
│
├── templates/
│   └── index.html
│
├── static/
│   ├── style.css
│   └── script.js
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/divyadharshini250907-maker/password-generator-strength-checker.git
```

### 2. Open the project folder

```bash
cd password-generator-strength-checker
```

### 3. Install Flask

```bash
pip install flask
```

### 4. Run the application

```bash
python app.py
```

### 5. Open in your browser

Visit:

```text
http://127.0.0.1:5000
```

## 📊 Password Strength Criteria

The application evaluates passwords using four criteria:

| Criteria | Score |
|---|---:|
| At least 8 characters | 25 |
| Uppercase letters | 25 |
| Numbers | 25 |
| Special characters | 25 |
| **Maximum score** | **100** |

**Strength Ratings:**
- Strong: 75–100
- Moderate: 50–74
- Weak: Below 50

Common weak passwords receive a score penalty.

## 🎯 Project Objective

The main objective of SecureKey is to help users understand password security and encourage the use of stronger passwords through password generation and strength evaluation.

## 👩‍💻 Developer

**Divya Dharshini**

B.Tech – Information Technology

## 📌 GitHub Repository

[SecureKey – Password Generator & Strength Checker](https://github.com/divyadharshini250907-maker/password-generator-strength-checker)

---

⭐ If you find this project useful, consider giving the repository a star!

**Note:** This is an educational project. The current generator uses Python's `random` module and is not intended for generating passwords for sensitive real-world accounts. A cryptographically secure generator should use Python's `secrets` module.
