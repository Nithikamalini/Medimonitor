require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

connectDB();

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/medicines', require('./routes/medicineRoutes'));
app.use('/api/contact', require('./routes/contactRoutes'));

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', mode: process.env.USE_LOCAL_DB === 'true' ? 'LOCAL' : 'CLOUD' });
});

// Port 3000 is the most common and least likely to be blocked
const PORT = 3000;

app.listen(PORT, () => {
    console.log('\n==================================================');
    console.log('🌟 MEDIMONITOR IS READY!');
    console.log(`👉 STEP 1: Keep this window open.`);
    console.log(`👉 STEP 2: Open Edge and go to:`);
    console.log(`   http://localhost:${PORT}/login.html`);
    console.log('==================================================\n');
});
