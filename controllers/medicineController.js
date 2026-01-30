const Medicine = require('../models/Medicine');
const { readDb, isLocalMode } = require('../config/localDb');

exports.getMedicines = async (req, res) => {
    try {
        const { search, imprint, color, shape } = req.query;

        if (isLocalMode()) {
            const db = readDb();
            let medicines = db.medicines;
            if (search) {
                medicines = medicines.filter(m => m.name.toLowerCase().includes(search.toLowerCase()));
            }
            if (imprint) {
                medicines = medicines.filter(m => m.imprint && m.imprint.toLowerCase().includes(imprint.toLowerCase()));
            }
            if (color) {
                medicines = medicines.filter(m => m.color === color.toLowerCase());
            }
            if (shape) {
                medicines = medicines.filter(m => m.shape === shape.toLowerCase());
            }
            return res.json(medicines);
        }

        let query = {};
        if (search) query.name = { $regex: search, $options: 'i' };
        if (imprint) query.imprint = { $regex: imprint, $options: 'i' };
        if (color) query.color = color;
        if (shape) query.shape = shape;

        const medicines = await Medicine.find(query);
        res.json(medicines);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

exports.getMedicineById = async (req, res) => {
    try {
        if (isLocalMode()) {
            const db = readDb();
            const medicine = db.medicines.find(m => m.id === req.params.id);
            if (!medicine) return res.status(404).json({ msg: 'Medicine not found' });
            return res.json(medicine);
        }
        const medicine = await Medicine.findById(req.params.id);
        if (!medicine) return res.status(404).json({ msg: 'Medicine not found' });
        res.json(medicine);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

exports.addMedicine = async (req, res) => {
    try {
        if (isLocalMode()) {
            return res.status(403).json({ msg: 'Adding medicine not allowed in local mode' });
        }
        const newMedicine = new Medicine(req.body);
        const medicine = await newMedicine.save();
        res.json(medicine);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};
