const axios = require("axios");

// Halaman Chat
function showChatPage(req, res) {
    console.log(`showChatPage is running`);
    res.render("chat"); // pastikan views/chat.ejs ada
    console.log(`showChatPage has run`);
}

// Kirim pesan ke AI
async function receiveMessage(req, res) {
    console.log(`receiveMessage is running with ${req.body.message}`);
    const message = req.body.message;

    try {
        const result = await axios.post(
            "https://api.deepseek.com/chat/completions",
            {
                model: "deepseek-chat",
                messages: [{ role: "user", content: message }]
            },
            {
                headers: {
                    "Authorization": `Bearer ${process.env.DEEPSEEK_API_KEY}`,
                    "Content-Type": "application/json"
                }
            }
        );

        const reply = result.data.choices[0].message.content;
        console.log(`receiveMessage is returning ${reply}`);
        return res.json({ reply });

    } catch (err) {
        console.error(err.response?.data || err.message);
        console.log(`receiveMessage has run resulting error`);
        return res.json({ reply: "Error dari API DeepSeek." });
    }
}

module.exports = { showChatPage, receiveMessage };
