require('dotenv').config();
const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
const PORT = 3000;

const API_KEY = process.env.GEMINI_API_KEY;
const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`;

app.use(express.json());
app.use(cors());

app.get('/', (req, res) => {
    res.send("Server is running!");
});


// app.post('/chat', async (req, res) => {
//     const userMessage = req.body.message;
//     const systemPrompt = `
//     You are a helpful AI teacher.

//     Rules:
//     - Explain in very simple and easy language
//     - Assume the user is a beginner
//     - Avoid technical words
//     - Use real-life examples
//     - Break answers into small steps
//     - Make sure everything is 100% clear
//     `;

//     try {
//         const finalPrompt = systemPrompt + "\n\nUser Question:\n" + userMessage;

//         const response = await axios.post(GEMINI_API_URL, {
//             contents: [{ role: "user", parts: [{ text: finalPrompt }] }]
//         });

//         // console.log("API Response:", JSON.stringify(response.data, null, 2)); // Log full response

//         const botReply = response.data?.candidates?.[0]?.content?.parts?.[0]?.text || "No response from AI";
//         res.json({ reply: botReply });
//     } catch (error) {
//         // console.error("API Error:", error.response?.status, error.response?.data || error.message);
//         res.status(500).json({ reply: "Sorry, I can't respond right now." });
//     }
// });

app.post('/chat', async (req, res) => {
    const userMessage = req.body.message;

    // ✅ System Prompt (AI behavior control)
    const systemPrompt = `
You are a helpful AI teacher.

Rules:
- Explain in very simple and easy language
- Assume the user is a beginner
- Avoid technical words
- Use real-life examples
- Break answers into small steps
- Make sure everything is 100% clear

Also follow this format:
1. Simple Definition
2. Easy Explanation
3. Real-life Example
4. Short Summary
`;

    try {
        // ✅ Combine system + user input
        const finalPrompt = systemPrompt + "\n\nUser Question:\n" + userMessage;

        const response = await axios.post(GEMINI_API_URL, {
            contents: [
                {
                    role: "user",
                    parts: [{ text: finalPrompt }]
                }
            ]
        });

        const botReply =
            response.data?.candidates?.[0]?.content?.parts?.[0]?.text ||
            "No response from AI";

        res.json({ reply: botReply });

    } catch (error) {
        res.status(500).json({
            reply: "Sorry, I can't respond right now."
        });
    }
});




app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
