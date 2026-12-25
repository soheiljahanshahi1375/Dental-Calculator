from flask import Flask, request, jsonify
import webbrowser
from threading import Timer

app = Flask(__name__)

prices = {
    "insurance": [20000000, 30000000, 40000000, 50000000,
                  60000000, 70000000, 80000000, 90000000, 20000000],
    "kosar": [21780000, 38430000],
}

def calculate(price, percent):
    return price * percent / 100

@app.route("/")
def home():
    return app.send_static_file("dentist structure.html")

@app.route("/calculate", methods=["POST"])
def handle():
    data = request.get_json()
    percent = float(data["percent"])
    indexes = data["indexes"]
    total_price = sum(prices[data["insurance"]][i] for i in indexes)
    amount = round(calculate(total_price, percent))
    return jsonify(total_price=total_price, amount=amount)

def open_browser():
    webbrowser.open("http://127.0.0.1:5000")

Timer(1, open_browser).start()
app.run(port=5000)
