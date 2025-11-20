const express = require('express');
const router = express.Router();
const {
    searchCountry,
    getAllCountries,
    getCountryById,
    deleteCountry
} = require('../controllers/countryController');

// Rutas
router.get('/search/:name', searchCountry);
router.get('/', getAllCountries);
router.get('/:id', getCountryById);
router.delete('/:id', deleteCountry);

module.exports = router;