require('dotenv').config();
const axios = require('axios');

const API_KEY = process.env.GEMINI_API_KEY;
const SERVER_URL = "http://localhost:3000/chat"; // Use the backend server

async function chatWithGemini(userMessage) {
    try {
        // Send the message to the backend server
        const response = await axios.post(SERVER_URL, { message: userMessage });

        // Extract and return chatbot reply
        return response.data.reply;
    } catch (error) {
        console.error("Error:", error.response ? error.response.data : error.message);
        return "Sorry, I am having trouble right now.";
    }
}

// Example usage
async function startChat() {
    const userMessage = "Hello! How are you?";
    const response = await chatWithGemini(userMessage);
    console.log("Chatbot:", response);
}

startChat();
