const mongoose = require('mongoose');

const medicineSchema = new mongoose.Schema({
    name: { type: String, required: true },
    dosage: { type: String },
    sideEffects: [{ type: String }],
    ageLimit: { type: String },
    quantity: { type: String },
    imprint: { type: String },
    color: { type: String },
    shape: { type: String },
    usage: { type: String }
});

module.exports = mongoose.model('Medicine', medicineSchema);
