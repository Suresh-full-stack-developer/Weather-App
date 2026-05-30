const SearchHistory = require('../models/SearchHistory');

// Save a search
const saveSearch = async (req, res) => {
  try {
    const { city, country, lat, lon } = req.body;
    if (!city) return res.status(400).json({ error: 'City is required' });

    // Upsert: update timestamp if exists, otherwise create
    const entry = await SearchHistory.findOneAndUpdate(
      { city: city.toLowerCase() },
      { city: city.toLowerCase(), displayName: city, country, lat, lon, searchedAt: new Date() },
      { upsert: true, new: true }
    );

    res.json(entry);
  } catch (err) {
    res.status(500).json({ error: 'Failed to save search' });
  }
};

// Get recent searches (last 8)
const getRecentSearches = async (req, res) => {
  try {
    const searches = await SearchHistory.find()
      .sort({ searchedAt: -1 })
      .limit(8)
      .select('displayName country searchedAt -_id');
    res.json(searches);
  } catch (err) {
    res.status(500).json({ error: 'Failed to get search history' });
  }
};

// Clear all history
const clearHistory = async (req, res) => {
  try {
    await SearchHistory.deleteMany({});
    res.json({ message: 'History cleared' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to clear history' });
  }
};

module.exports = { saveSearch, getRecentSearches, clearHistory };
