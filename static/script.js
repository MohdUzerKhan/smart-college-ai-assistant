
// Send message to chatbot
async function sendMessage() {

    const input = document.getElementById("user-input");
    const chatBox = document.getElementById("chat-box");

    const message = input.value.trim();

    if (message === "") {
        return;
    }

    // Display user message
    const userMessage = document.createElement("div");
    userMessage.className = "message user-message";
    userMessage.textContent = message;

    chatBox.appendChild(userMessage);

    input.value = "";
    chatBox.scrollTop = chatBox.scrollHeight;

    // Create typing indicator
    const typing = document.createElement("div");
    typing.className = "message bot-message";
    typing.id = "typing-indicator";
    typing.textContent = "AI is typing...";

    chatBox.appendChild(typing);
    chatBox.scrollTop = chatBox.scrollHeight;

    try {

        // Send request to Flask backend
        const response = await fetch("/chat", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                message: message
            })
        });

        if (!response.ok) {
            throw new Error("Server error");
        }

        const data = await response.json();

        // Remove typing indicator
        typing.remove();

        // Display chatbot response
        const botMessage = document.createElement("div");
        botMessage.className = "message bot-message";
        botMessage.textContent = data.response;

        chatBox.appendChild(botMessage);

    } catch (error) {

        // Remove typing indicator
        typing.remove();

        // Display error message
        const errorMessage = document.createElement("div");
        errorMessage.className = "message bot-message";
        errorMessage.textContent =
            "Unable to connect to the server. Please try again.";

        chatBox.appendChild(errorMessage);

        console.error("Chatbot Error:", error);
    }

    chatBox.scrollTop = chatBox.scrollHeight;
}


// Quick question buttons
function askQuestion(question) {

    const input = document.getElementById("user-input");

    input.value = question;

    sendMessage();
}


// Clear chat conversation
function clearChat() {

    const chatBox = document.getElementById("chat-box");

    chatBox.innerHTML = `
        <div class="message bot-message">
            Hello! 👋 Welcome back to College AI Assistant.
            <br><br>
            How can I help you today?
        </div>
    `;
}


// Send message using Enter key
document.getElementById("user-input").addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Enter") {
            sendMessage();
        }

    }
);
