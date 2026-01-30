const express = require('express');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

app.get('/test', (req, res) => res.json({ msg: 'Server is running!' }));

app.post('/api/auth/register', (req, res) => {
    console.log('Register request received:', req.body);
    res.json({ token: 'mock-token' });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Test server started on port ${PORT}`));
