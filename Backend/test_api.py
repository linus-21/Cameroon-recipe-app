import requests

url = "http://127.0.0.1:5000/search"
# Use names exactly as they appear in your ingredients.csv
data = {
    "ingredients": ["Palm Oil", "Onion", "Salt", "Eru Leaves"]
}

response = requests.post(url, json=data)
print(response.json())