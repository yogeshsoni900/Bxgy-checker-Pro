const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// 🔑 YOUR VALID LICENSE KEYS
// You can manage this list here or move it to a database later.
const VALID_KEYS = [
    "A9F3-X2-K7M8-QP4",
    "Z4K8-B9-M2F7-8LQ",
    "T7Q2-9A-XM4F-P8K",
    "M8ZQ-L7-4F9A-X2K",
    "R2P9-XF-M7A4-K8Z"
];

// Endpoint to verify a license key
app.post('/verify-license', (req, res) => {
    const { key } = req.body;

    if (!key) {
        return res.status(400).json({ success: false, message: "Key is required" });
    }

    if (VALID_KEYS.includes(key.trim())) {
        return res.json({ 
            success: true, 
            message: "License activated!",
            // You can optionally send the expiration duration (e.g., 15 days) 
            // if you want the server to control it.
            expiresInDays: 15 
        });
    } else {
        return res.status(401).json({ success: false, message: "Invalid license key" });
    }
});

app.listen(PORT, () => {
    console.log(`🚀 BxGy License Server is running on http://localhost:${PORT}`);
    console.log(`Valid keys are: ${VALID_KEYS.join(', ')}`);
});
