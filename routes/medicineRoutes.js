const express = require('express');
const router = express.Router();
const { getMedicines, getMedicineById, addMedicine } = require('../controllers/medicineController');

router.get('/', getMedicines);
router.get('/:id', getMedicineById);
router.post('/', addMedicine); // This could be protected later

module.exports = router;
