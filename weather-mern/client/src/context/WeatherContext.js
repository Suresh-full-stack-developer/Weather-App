import React, { createContext, useContext, useState, useCallback } from 'react';
import { fetchWeatherByCity, fetchWeatherByCoords, saveSearch } from '../utils/api';

const WeatherContext = createContext(null);

export const WeatherProvider = ({ children }) => {
  const [weather, setWeather]   = useState(null);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState(null);
  const [unit, setUnit]         = useState('C'); // 'C' | 'F'

  const loadByCity = useCallback(async (name) => {
    setLoading(true); setError(null);
    try {
      const data = await fetchWeatherByCity(name);
      setWeather(data);
      saveSearch(data.location.name, data.location.country, data.location.lat, data.location.lon);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load weather.');
    } finally {
      setLoading(false);
    }
  }, []);

  const loadByCoords = useCallback(async (lat, lon) => {
    setLoading(true); setError(null);
    try {
      const data = await fetchWeatherByCoords(lat, lon);
      setWeather(data);
      saveSearch(data.location.name, data.location.country, data.location.lat, data.location.lon);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load weather.');
    } finally {
      setLoading(false);
    }
  }, []);

  const toggleUnit = () => setUnit(u => u === 'C' ? 'F' : 'C');

  return (
    <WeatherContext.Provider value={{
      weather, loading, error, unit,
      loadByCity, loadByCoords, toggleUnit, setError
    }}>
      {children}
    </WeatherContext.Provider>
  );
};

export const useWeather = () => {
  const ctx = useContext(WeatherContext);
  if (!ctx) throw new Error('useWeather must be inside WeatherProvider');
  return ctx;
};
