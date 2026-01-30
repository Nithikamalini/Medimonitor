const Contact = require('../models/Contact');
const { readDb, writeDb, isLocalMode } = require('../config/localDb');

exports.submitContact = async (req, res) => {
    try {
        const { name, email, message } = req.body;

        if (isLocalMode()) {
            const db = readDb();
            const newEntry = { id: Date.now().toString(), name, email, message, date: new Date() };
            db.contacts.push(newEntry);
            writeDb(db);
            return res.json({ msg: 'Message received locally! We will get back to you soon.' });
        }

        const newContact = new Contact({ name, email, message });
        await newContact.save();
        res.json({ msg: 'Message received! We will get back to you soon.' });
    } catch (err) {
        console.error('Contact Error:', err.message);
        res.status(500).json({ msg: 'Server error', error: err.message });
    }
};
