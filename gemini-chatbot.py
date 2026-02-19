from flask import Flask,render_template,request
from google import genai
from dotenv import load_dotenv
import os
load_dotenv()

# Get API key from environment
api_key = os.getenv("API_KEY")
app = Flask(__name__)
client = genai.Client(api_key=api_key)

chat = client.chats.create(model="gemini-2.5-flash-lite")


chat_history = []

@app.route("/", methods=["GET"])
def home():
    return render_template("index.html", chat_history=chat_history)

@app.route("/message", methods=["POST"])
def message():
    user_message = request.form.get("message")
    
    if user_message:
        try:
            response = chat.send_message(user_message)
            bot_message = response.text

            chat_history.append({"role": "user", "text": user_message})
            chat_history.append({"role": "assistant", "text": bot_message})

            print(f"User: {user_message}")
            print(f"Bot: {bot_message}")

        except Exception as e:
            print(f"Error: {e}")
            chat_history.append({"role": "assistant", "text": f"Error: {str(e)}"})

    return render_template("index.html", chat_history=chat_history)

if __name__ == "__main__":
    app.run(debug=True)



       


