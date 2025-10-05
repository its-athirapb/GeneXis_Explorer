from flask import Flask, render_template, jsonify, request
import json

app = Flask(__name__)

# Load experiment data
with open("experiments.json") as f:
    experiments = json.load(f)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/data")
def data():
    return jsonify(experiments)

@app.route("/search")
def search():
    query = request.args.get("q", "").lower()
    filtered = [
        exp for exp in experiments
        if query in exp["title"].lower()
        or query in exp["organism"].lower()
        or query in exp["description"].lower()
    ]
    return jsonify(filtered)

@app.route("/get_data")
def get_data():
    # Count experiments per year
    year_count = {}
    for exp in experiments:
        year = exp["year"]
        year_count[year] = year_count.get(year, 0) + 1

    labels = list(year_count.keys())
    values = list(year_count.values())

    data = {"labels": labels, "values": values}
    return jsonify(data)

if __name__ == "__main__":
    app.run(debug=True)
