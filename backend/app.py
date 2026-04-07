from flask import Flask, request, jsonify
from flask_cors import CORS
import json
import os

app = Flask(__name__)
CORS(app)

# Load firewall rules from the JSON file
rules_file_path = os.path.join(os.path.dirname(__file__), 'data', 'rules.json')
with open(rules_file_path, 'r') as file:
    firewall_rules = json.load(file)

@app.route('/simulate', methods=['POST'])
def simulate():
    try:
        data = request.get_json()
        ip = data.get('ip')
        port = int(data.get('port'))
        protocol = data.get('protocol').upper()

        for rule in firewall_rules:
            if (
                rule['ip'] == ip
                and rule['port'] == port
                and rule['protocol'].upper() == protocol
            ):
                return jsonify({'result': rule['action'].capitalize()})

        return jsonify({'result': 'Deny'})  # default if no rule matches
    except Exception as e:
        return jsonify({'error': str(e)}), 400

if __name__ == '__main__':
    app.run(debug=True)
