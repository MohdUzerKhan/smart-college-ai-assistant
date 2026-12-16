
from flask import Flask, render_template, request, jsonify
import json
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

app = Flask(__name__)

# Load college knowledge base
with open("knowledge_base.json", "r") as file:
    knowledge = json.load(file)

faqs = knowledge["faqs"]

questions = [item["question"] for item in faqs]
answers = [item["answer"] for item in faqs]

# Convert questions into numerical vectors
vectorizer = TfidfVectorizer()
question_vectors = vectorizer.fit_transform(questions)


def get_response(user_question):

    user_vector = vectorizer.transform([user_question])

    similarity = cosine_similarity(
        user_vector, question_vectors
    )

    best_match = similarity.argmax()
    confidence = similarity[0][best_match]

    if confidence < 0.20:
        return "Sorry, I couldn't understand your question. Please try asking about college courses, admissions or timings."

    return answers[best_match]


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/chat", methods=["POST"])
def chat():

    data = request.get_json()
    user_message = data.get("message", "").strip()

    if not user_message:
        return jsonify({"response": "Please enter a question."})

    response = get_response(user_message)

    return jsonify({"response": response})


if __name__ == "__main__":
    app.run(debug=True)
