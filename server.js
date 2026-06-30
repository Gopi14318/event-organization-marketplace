const express = require('express');
const mongoose = require('mongoose');
const nodemailer = require('nodemailer');
const cors = require('cors');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs'); 
const jwt = require('jsonwebtoken'); 

const User = require('./models/User'); 
const Service = require('./models/Service'); 

dotenv.config();
const app = express();

// Payload limit penchamu, endukante vendor photos upload chestharu
app.use(express.json({ limit: '50mb' })); 
app.use(express.urlencoded({ limit: '50mb', extended: true }));
app.use(cors());

let otpStore = {};

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('✅ Connected to MongoDB'))
    .catch(err => console.log('❌ DB Error:', err));

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS }
});

// --- 1. AUTH LOGIN (Session Persistence Support) ---
app.post('/api/auth/login', async (req, res) => {
    const { email, password, role } = req.body; 
    try {
        const user = await User.findOne({ email });
        // Password hash check mariyu Role validation
        if (user && await bcrypt.compare(password, user.password)) {
            if (role && user.role !== role) {
                return res.status(403).json({ error: `Access Denied. Account is ${user.role}.` });
            }
            // JWT token generate chestunnam to keep session active for 24 hours
            const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '24h' });
            res.status(200).json({ success: true, user, token });
        } else {
            res.status(401).json({ error: "Invalid Credentials" });
        }
    } catch (err) { res.status(500).json({ error: "Server Error" }); }
});

// --- 2. VENDOR LISTING SUBMISSION (Grouping & Multi-Step Support) ---
app.post('/api/vendor/add-listing', async (req, res) => {
    try {
        // prakaram multiple categories ni backend lo save chestunnam
        const newListing = new Service({ 
            ...req.body,
            isApproved: false // Initial status eppudu false ga untundi
        });
        await newListing.save();
        res.status(200).json({ success: true, message: "Listing submitted! Admin verification pending." });
    } catch (err) { 
        console.error("Save Error:", err);
        res.status(500).json({ message: "Failed to save listing" }); 
    }
});

// --- 3. IDENTITY VERIFICATION (Aadhar OTP Logic) ---
app.post('/api/auth/send-identity-otp', async (req, res) => {
    const { email, aadhar } = req.body;
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    otpStore[email + "_id"] = otp; // Separate key to avoid conflict with login OTP
    try {
        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: email,
            subject: 'Aadhar Identity Verification',
            text: `Your Identity Verification OTP for Aadhar (${aadhar}) is: ${otp}`
        });
        res.status(200).json({ message: 'Identity OTP sent!' });
    } catch (err) { res.status(500).json({ error: 'Mail error' }); }
});

// Existing Verify Identity OTP and Registration routes...
app.post('/api/auth/verify-identity-otp', (req, res) => {
    const { email, otp } = req.body;
    if (otpStore[email + "_id"] === otp) {
        delete otpStore[email + "_id"];
        res.status(200).json({ success: true });
    } else { res.status(400).json({ error: "Invalid OTP" }); }
});

app.listen(5000, () => console.log(`🚀 Server running on port 5000`));