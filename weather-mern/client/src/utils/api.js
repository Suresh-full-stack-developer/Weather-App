import axios from 'axios';

const api = axios.create({ baseURL: '/api' });

export const fetchWeatherByCity = (name) =>
  api.get(`/weather/city?name=${encodeURIComponent(name)}`).then(r => r.data);

export const fetchWeatherByCoords = (lat, lon) =>
  api.get(`/weather/coords?lat=${lat}&lon=${lon}`).then(r => r.data);

export const saveSearch = (city, country, lat, lon) =>
  api.post('/search/save', { city, country, lat, lon }).then(r => r.data).catch(() => null);

export const getRecentSearches = () =>
  api.get('/search/history').then(r => r.data).catch(() => []);

export const clearHistory = () =>
  api.delete('/search/clear').then(r => r.data).catch(() => null);
