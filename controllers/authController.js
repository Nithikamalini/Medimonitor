const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { readDb, writeDb, isLocalMode } = require('../config/localDb');
// Only import Mongoose User if NOT in local mode to prevent hangups
const User = isLocalMode() ? null : require('../models/User');

exports.register = async (req, res) => {
    const { username, email, password } = req.body;
    try {
        if (isLocalMode()) {
            console.log(`[Local] Registering: ${email}`);
            const db = readDb();
            if (db.users.find(u => u.email === email)) {
                return res.status(400).json({ msg: 'User already exists' });
            }
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);
            const newUser = { id: Date.now().toString(), username, email, password: hashedPassword };
            db.users.push(newUser);
            writeDb(db);

            const payload = { user: { id: newUser.id } };
            const token = jwt.sign(payload, process.env.JWT_SECRET || 'secret', { expiresIn: '1h' });
            return res.json({ token });
        }

        // Cloud logic (only runs if USE_LOCAL_DB is False)
        let user = await User.findOne({ email });
        if (user) return res.status(400).json({ msg: 'User already exists' });
        user = new User({ username, email, password });
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(password, salt);
        await user.save();
        const payload = { user: { id: user.id } };
        const token = jwt.sign(payload, process.env.JWT_SECRET || 'secret', { expiresIn: '1h' });
        res.json({ token });

    } catch (err) {
        console.error('Registration Error:', err.message);
        res.status(500).json({ msg: 'Server error', error: err.message });
    }
};

exports.login = async (req, res) => {
    const { email, password } = req.body;
    try {
        if (isLocalMode()) {
            console.log(`[Local] Login attempt: ${email}`);
            const db = readDb();
            const user = db.users.find(u => u.email === email);
            if (!user) return res.status(400).json({ msg: 'Invalid Credentials' });

            const isMatch = await bcrypt.compare(password, user.password);
            if (!isMatch) return res.status(400).json({ msg: 'Invalid Credentials' });

            const payload = { user: { id: user.id } };
            const token = jwt.sign(payload, process.env.JWT_SECRET || 'secret', { expiresIn: '1h' });
            return res.json({ token });
        }

        let user = await User.findOne({ email });
        if (!user) return res.status(400).json({ msg: 'Invalid Credentials' });
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ msg: 'Invalid Credentials' });
        const payload = { user: { id: user.id } };
        const token = jwt.sign(payload, process.env.JWT_SECRET || 'secret', { expiresIn: '1h' });
        res.json({ token });

    } catch (err) {
        console.error('Login Error:', err.message);
        res.status(500).json({ msg: 'Server error', error: err.message });
    }
};
