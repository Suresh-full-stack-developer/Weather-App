const express = require('express');
const router = express.Router();
const { saveSearch, getRecentSearches, clearHistory } = require('../controllers/searchController');

// GET /api/search/history
router.get('/history', getRecentSearches);

// POST /api/search/save
router.post('/save', saveSearch);

// DELETE /api/search/clear
router.delete('/clear', clearHistory);

module.exports = router;
