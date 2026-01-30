const mongoose = require('mongoose');
const Medicine = require('./models/Medicine');
require('dotenv').config();

const medicinesData = [
    { name: "Paracetamol", dosage: "500mg", sideEffects: ["Nausea", "Rash", "Liver damage (with overdose)"], ageLimit: "Adults and children above 12 years", quantity: "10 tablets per pack", imprint: "93 5510", color: "white", shape: "round", usage: "For mild pain and fever relief" },
    { name: "Dolo", dosage: "650mg", sideEffects: ["Dizziness", "Nausea", "Stomach upset"], ageLimit: "Adults and children above 12 years", quantity: "10 tablets per pack", imprint: "D650", color: "white", shape: "round", usage: "For pain relief and fever" },
    { name: "Ibuprofen", dosage: "400mg", sideEffects: ["Heartburn", "Nausea", "Dizziness"], ageLimit: "Adults and children above 12 years", quantity: "20 tablets per pack", imprint: "L372", color: "blue", shape: "oval", usage: "For inflammation and pain relief" },
    { name: "Amoxicillin", dosage: "500mg", sideEffects: ["Diarrhea", "Nausea", "Skin rash", "Allergic reaction"], ageLimit: "Adults and children above 6 years", quantity: "10 capsules per pack", imprint: "APO500", color: "pink", shape: "oval", usage: "For bacterial infections" },
    { name: "Aspirin", dosage: "325mg", sideEffects: ["Stomach upset", "Bleeding", "Nausea", "Ringing in ears", "Heartburn"], ageLimit: "Adults over 18 years", quantity: "15 tablets per pack", imprint: "L777", color: "white", shape: "round", usage: "For pain relief, inflammation" },
    { name: "Vitamin C", dosage: "1000mg", sideEffects: ["Stomach upset", "Nausea"], ageLimit: "Adults", quantity: "30 tablets per pack", imprint: "V360", color: "orange", shape: "round", usage: "For immune support" },
    { name: "Hydrochlorothiazide", dosage: "25mg", sideEffects: ["Dizziness", "Dehydration", "Low potassium"], ageLimit: "Adults", quantity: "10 tablets per pack", imprint: "H680", color: "green", shape: "round", usage: "For high blood pressure" },
    { name: "Sertraline", dosage: "50mg", sideEffects: ["Dizziness", "Insomnia", "Dry mouth", "Nausea", "Sexual dysfunction"], ageLimit: "Adults", quantity: "10 tablets per pack", imprint: "S200", color: "white", shape: "round", usage: "For depression and anxiety" },
    { name: "Tadalafil", dosage: "10mg", sideEffects: ["Headache", "Back pain", "Indigestion"], ageLimit: "Adults", quantity: "10 tablets per pack", imprint: "T100", color: "yellow", shape: "oval", usage: "For erectile dysfunction" },
    { name: "Fluoxetine", dosage: "20mg", sideEffects: ["Nausea", "Insomnia", "Dizziness"], ageLimit: "Adults", quantity: "10 capsules per pack", imprint: "FZ101", color: "blue", shape: "capsule", usage: "For depression and anxiety" },
    { name: "Bupropion", dosage: "150mg", sideEffects: ["Dry mouth", "Insomnia", "Anxiety"], ageLimit: "Adults", quantity: "10 tablets per pack", imprint: "B999", color: "white", shape: "round", usage: "For depression and smoking cessation" },
    { name: "Ranitidine", dosage: "150mg", sideEffects: ["Headache", "Dizziness", "Constipation"], ageLimit: "Adults", quantity: "10 tablets per pack", imprint: "R310", color: "green", shape: "round", usage: "For acid reflux and ulcers" },
    { name: "Zolpidem", dosage: "10mg", sideEffects: ["Drowsiness", "Dizziness", "Headache"], ageLimit: "Adults", quantity: "10 tablets per pack", imprint: "Z300", color: "pink", shape: "oval", usage: "For insomnia" },
    { name: "Prednisone", dosage: "5mg", sideEffects: ["Weight gain", "Insomnia", "Increased appetite", "Mood changes", "Increased blood sugar"], ageLimit: "Adults", quantity: "10 tablets per pack", imprint: "P720", color: "white", shape: "round", usage: "For inflammation and immune disorders" },
    { name: "Omeprazole", dosage: "20mg", sideEffects: ["Headache", "Nausea", "Abdominal pain", "Diarrhea"], ageLimit: "Adults", quantity: "10 capsules per pack", imprint: "O150", color: "yellow", shape: "capsule", usage: "For acid reflux" },
    { name: "Alprazolam", dosage: "1mg", sideEffects: ["Drowsiness", "Dizziness", "Dry mouth", "Memory problems"], ageLimit: "Adults", quantity: "10 tablets per pack", imprint: "A520", color: "blue", shape: "oval", usage: "For anxiety and panic disorders" },
    { name: "Naproxen", dosage: "500mg", sideEffects: ["Nausea", "Heartburn", "Dizziness"], ageLimit: "Adults", quantity: "10 tablets per pack", imprint: "N870", color: "blue", shape: "oval", usage: "For inflammation and pain relief" },
    { name: "Meloxicam", dosage: "7.5mg", sideEffects: ["Stomach upset", "Dizziness", "Headache"], ageLimit: "Adults", quantity: "10 tablets per pack", imprint: "M990", color: "green", shape: "oval", usage: "For inflammation and pain" },
    { name: "Ketorolac", dosage: "10mg", sideEffects: ["Stomach upset", "Dizziness", "Headache"], ageLimit: "Adults", quantity: "10 tablets per pack", imprint: "K122", color: "white", shape: "round", usage: "For pain relief" },
    { name: "Lorazepam", dosage: "1mg", sideEffects: ["Drowsiness", "Dizziness", "Blurred vision"], ageLimit: "Adults", quantity: "10 tablets per pack", imprint: "L333", color: "blue", shape: "round", usage: "For anxiety" },
    { name: "Cetirizine", dosage: "10mg", sideEffects: ["Drowsiness", "Dry mouth", "Headache"], ageLimit: "Adults and children above 6 years", quantity: "10 tablets per pack" },
    { name: "Metformin", dosage: "500mg", sideEffects: ["Nausea", "Diarrhea", "Stomach upset"] },
    { name: "Lisinopril", dosage: "10mg", sideEffects: ["Dizziness", "Cough", "Low blood pressure"] },
    { name: "Simvastatin", dosage: "20mg", sideEffects: ["Muscle pain", "Headache", "Nausea"] },
    { name: "Losartan", dosage: "50mg", sideEffects: ["Dizziness", "Cough", "Fatigue"] },
    { name: "Furosemide", dosage: "40mg", sideEffects: ["Dizziness", "Dehydration", "Low potassium"] },
    { name: "Gabapentin", dosage: "300mg", sideEffects: ["Drowsiness", "Dizziness", "Swelling in the hands or feet"] },
    { name: "Doxycycline", dosage: "100mg", sideEffects: ["Nausea", "Sun sensitivity", "Esophageal irritation"] },
    { name: "Clonazepam", dosage: "0.5mg", sideEffects: ["Drowsiness", "Dizziness", "Memory problems"] },
    { name: "Diazepam", dosage: "5mg", sideEffects: ["Drowsiness", "Tiredness", "Confusion"] },
    { name: "Levothyroxine", dosage: "50mcg", sideEffects: ["Hair loss", "Headache", "Insomnia"] },
    { name: "Warfarin", dosage: "2mg", sideEffects: ["Bleeding", "Bruising", "Nausea"] }
];

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        await Medicine.deleteMany({});
        await Medicine.insertMany(medicinesData);
        console.log('Database Seeded!');
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seedDB();
