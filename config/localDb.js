const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '../data/db.json');

const isLocalMode = () => {
    const flag = String(process.env.USE_LOCAL_DB).toLowerCase().trim();
    return flag === 'true' || flag === '1';
};

const readDb = () => {
    if (!fs.existsSync(dbPath)) {
        // Create initial empty DB if missing
        const initial = { users: [], medicines: [], contacts: [] };
        fs.writeFileSync(dbPath, JSON.stringify(initial, null, 2));
        return initial;
    }
    const data = fs.readFileSync(dbPath);
    return JSON.parse(data);
};

const writeDb = (data) => {
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
};

module.exports = { readDb, writeDb, isLocalMode };
