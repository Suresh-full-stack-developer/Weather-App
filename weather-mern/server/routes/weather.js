const express = require('express');
const router = express.Router();
const { getWeatherByCity, getWeatherByCoords } = require('../controllers/weatherController');

// GET /api/weather/city?name=Chennai
router.get('/city', getWeatherByCity);

// GET /api/weather/coords?lat=13.08&lon=80.27
router.get('/coords', getWeatherByCoords);

module.exports = router;
