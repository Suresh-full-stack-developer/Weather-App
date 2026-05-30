const axios = require('axios');
const NodeCache = require('node-cache');

// Cache weather data for 10 minutes
const cache = new NodeCache({ stdTTL: 600 });

const GEOCODING_API = process.env.GEOCODING_API || 'https://geocoding-api.open-meteo.com/v1';
const WEATHER_API = process.env.WEATHER_API || 'https://api.open-meteo.com/v1';

const WMO_CODES = {
  0: { label: 'Clear Sky', icon: 'clear' },
  1: { label: 'Mainly Clear', icon: 'mainly-clear' },
  2: { label: 'Partly Cloudy', icon: 'partly-cloudy' },
  3: { label: 'Overcast', icon: 'overcast' },
  45: { label: 'Foggy', icon: 'fog' },
  48: { label: 'Icy Fog', icon: 'fog' },
  51: { label: 'Light Drizzle', icon: 'drizzle' },
  53: { label: 'Drizzle', icon: 'drizzle' },
  55: { label: 'Heavy Drizzle', icon: 'drizzle' },
  61: { label: 'Light Rain', icon: 'rain' },
  63: { label: 'Rain', icon: 'rain' },
  65: { label: 'Heavy Rain', icon: 'rain-heavy' },
  71: { label: 'Light Snow', icon: 'snow' },
  73: { label: 'Snow', icon: 'snow' },
  75: { label: 'Heavy Snow', icon: 'snow-heavy' },
  77: { label: 'Snow Grains', icon: 'snow' },
  80: { label: 'Light Showers', icon: 'showers' },
  81: { label: 'Showers', icon: 'showers' },
  82: { label: 'Heavy Showers', icon: 'showers-heavy' },
  85: { label: 'Snow Showers', icon: 'snow' },
  86: { label: 'Heavy Snow Showers', icon: 'snow-heavy' },
  95: { label: 'Thunderstorm', icon: 'thunder' },
  96: { label: 'Thunderstorm + Hail', icon: 'thunder' },
  99: { label: 'Severe Thunderstorm', icon: 'thunder' },
};

// GET /api/weather/city?name=Chennai
const getWeatherByCity = async (req, res) => {
  try {
    const { name } = req.query;
    if (!name) return res.status(400).json({ error: 'City name is required' });

    // Geocode the city
    const geoRes = await axios.get(`${GEOCODING_API}/search`, {
      params: { name, count: 1, language: 'en', format: 'json' }
    });

    if (!geoRes.data.results?.length) {
      return res.status(404).json({ error: `City "${name}" not found` });
    }

    const location = geoRes.data.results[0];
    return fetchAndRespond(res, location.latitude, location.longitude, location.name, location.country, location.timezone);
  } catch (err) {
    console.error('getWeatherByCity error:', err.message);
    res.status(500).json({ error: 'Failed to fetch weather data' });
  }
};

// GET /api/weather/coords?lat=13.08&lon=80.27
const getWeatherByCoords = async (req, res) => {
  try {
    const { lat, lon } = req.query;
    if (!lat || !lon) return res.status(400).json({ error: 'lat and lon are required' });

    // Reverse geocode
    let name = 'Your Location', country = '';
    try {
      const revRes = await axios.get(`${GEOCODING_API}/reverse`, {
        params: { latitude: lat, longitude: lon, language: 'en', format: 'json' }
      });
      if (revRes.data?.name) {
        name = revRes.data.name;
        country = revRes.data.country || '';
      }
    } catch (_) {}

    const timezone = 'auto';
    return fetchAndRespond(res, parseFloat(lat), parseFloat(lon), name, country, timezone);
  } catch (err) {
    console.error('getWeatherByCoords error:', err.message);
    res.status(500).json({ error: 'Failed to fetch weather data' });
  }
};

// Core fetch + format
const fetchAndRespond = async (res, lat, lon, name, country, timezone) => {
  const cacheKey = `weather_${lat.toFixed(2)}_${lon.toFixed(2)}`;
  const cached = cache.get(cacheKey);
  if (cached) return res.json({ ...cached, cached: true });

  const weatherRes = await axios.get(`${WEATHER_API}/forecast`, {
    params: {
      latitude: lat,
      longitude: lon,
      current: [
        'temperature_2m', 'apparent_temperature', 'weather_code',
        'wind_speed_10m', 'wind_direction_10m', 'relative_humidity_2m',
        'surface_pressure', 'visibility', 'is_day'
      ].join(','),
      hourly: 'temperature_2m,weather_code,precipitation_probability',
      daily: [
        'weather_code', 'temperature_2m_max', 'temperature_2m_min',
        'precipitation_probability_max', 'uv_index_max', 'sunrise', 'sunset',
        'wind_speed_10m_max'
      ].join(','),
      timezone: timezone || 'auto',
      forecast_days: 7,
      wind_speed_unit: 'kmh'
    }
  });

  const raw = weatherRes.data;
  const cur = raw.current;

  const payload = {
    location: { name, country, lat, lon, timezone },
    current: {
      temp: cur.temperature_2m,
      feelsLike: cur.apparent_temperature,
      humidity: cur.relative_humidity_2m,
      windSpeed: cur.wind_speed_10m,
      windDir: cur.wind_direction_10m,
      pressure: cur.surface_pressure,
      visibility: cur.visibility,
      isDay: cur.is_day,
      condition: WMO_CODES[cur.weather_code] || { label: 'Unknown', icon: 'clear' },
      wmoCode: cur.weather_code,
      time: cur.time
    },
    hourly: raw.hourly.time.slice(0, 48).map((t, i) => ({
      time: t,
      temp: raw.hourly.temperature_2m[i],
      condition: WMO_CODES[raw.hourly.weather_code[i]] || { label: 'Unknown', icon: 'clear' },
      wmoCode: raw.hourly.weather_code[i],
      precipProb: raw.hourly.precipitation_probability[i]
    })),
    daily: raw.daily.time.map((t, i) => ({
      date: t,
      tempMax: raw.daily.temperature_2m_max[i],
      tempMin: raw.daily.temperature_2m_min[i],
      condition: WMO_CODES[raw.daily.weather_code[i]] || { label: 'Unknown', icon: 'clear' },
      wmoCode: raw.daily.weather_code[i],
      precipProb: raw.daily.precipitation_probability_max[i],
      uvIndex: raw.daily.uv_index_max[i],
      windMax: raw.daily.wind_speed_10m_max[i],
      sunrise: raw.daily.sunrise[i],
      sunset: raw.daily.sunset[i]
    })),
    cached: false,
    fetchedAt: new Date().toISOString()
  };

  cache.set(cacheKey, payload);
  res.json(payload);
};

module.exports = { getWeatherByCity, getWeatherByCoords };
