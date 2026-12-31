
// Server JS
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Home Route
app.get("/", (req, res) => {
    res.send("Siam Creative Server is Running!");
});

// Contact Form Route
app.post("/send-message", async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        if (!name || !email || !subject || !message) {
            return res.status(400).json({
                success: false,
                message: "Please fill in all fields."
            });
        }
        // Debug
        console.log("EMAIL_TO:", JSON.stringify(process.env.EMAIL_TO));
        // Send email using Resend API
        const response = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${process.env.RESEND_API_KEY}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                from: "Siam Creative <onboarding@resend.dev>",
                to: [String(process.env.EMAIL_TO || "").trim()],
                reply_to: email,
                subject: `Portfolio Message: ${subject}`,
                text: `
Name: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}`
                
            })
        });

        const result = await response.json();

        if (!response.ok) {
            console.error("Resend Error:", result);

            return res.status(500).json({
                success: false,
                message: "Failed to send message."
            });
        }

        console.log("Email sent successfully:", result.id);

        return res.json({
            success: true,
            message: "Message sent successfully!"
        });

    } catch (error) {
        console.error("Server Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to send message."
        });
    }
});

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

