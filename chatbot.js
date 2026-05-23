document.addEventListener("DOMContentLoaded", () => {
    const chatMessages = document.getElementById("chat-messages");
    const chatInput = document.getElementById("chat-input");
    const chatSend = document.getElementById("chat-send");

    function appendMessage(text, sender) {
        const messageDiv = document.createElement("div");
        messageDiv.classList.add("message", sender);
        messageDiv.textContent = text;
        chatMessages.appendChild(messageDiv);
        
        // Auto-scroll to bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function generateBotResponse(userText) {
        const matchPattern = /about you|who you are|introduction|your background/i;
        
        if (matchPattern.test(userText)) {
            return "Hi! I'm Anvi Belure, a curious learner and creative explorer passionate about web development, UI design, and building meaningful projects.";
        }
        
        return "I'm still learning! Try asking about my background, projects, or skills.";
    }

    function handleSend() {
        const text = chatInput.value.trim();
        if (text === "") return;

        // Display user message
        appendMessage(text, "user");
        chatInput.value = "";

        // Simulate a slight delay for realistic bot response
        setTimeout(() => {
            const response = generateBotResponse(text);
            appendMessage(response, "bot");
        }, 500);
    }

    chatSend.addEventListener("click", handleSend);

    chatInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            handleSend();
        }
    });
});
