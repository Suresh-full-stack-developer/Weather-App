import React, { useState, useEffect, useRef } from 'react';
import { useWeather } from '../context/WeatherContext';
import { useGeolocation } from '../hooks/useGeolocation';
import { getRecentSearches, clearHistory } from '../utils/api';
import './SearchBar.css';

const SearchBar = () => {
  const { loadByCity, loadByCoords, unit, toggleUnit, loading } = useWeather();
  const [query, setQuery]         = useState('');
  const [history, setHistory]     = useState([]);
  const [showDrop, setShowDrop]   = useState(false);
  const inputRef = useRef(null);
  const wrapRef  = useRef(null);

  const { locate, locating } = useGeolocation(
    (lat, lon) => loadByCoords(lat, lon),
    (err)       => alert(err)
  );

  useEffect(() => {
    getRecentSearches().then(setHistory);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setShowDrop(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleSearch = () => {
    if (!query.trim()) return;
    setShowDrop(false);
    loadByCity(query.trim());
    getRecentSearches().then(setHistory);
  };

  const handleKey = (e) => {
    if (e.key === 'Enter') handleSearch();
    if (e.key === 'Escape') setShowDrop(false);
  };

  const pickHistory = (name) => {
    setQuery(name);
    setShowDrop(false);
    loadByCity(name);
  };

  const handleClearHistory = async () => {
    await clearHistory();
    setHistory([]);
    setShowDrop(false);
  };

  return (
    <div className="search-outer" ref={wrapRef}>
      <div className={`search-bar glass ${showDrop && history.length ? 'open' : ''}`}>
        <span className="search-icon">🔍</span>
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          onKeyDown={handleKey}
          onFocus={() => setShowDrop(true)}
          placeholder="Search city…"
          autoComplete="off"
          aria-label="Search city"
        />
        {query && (
          <button className="clear-btn" onClick={() => { setQuery(''); inputRef.current.focus(); }}>✕</button>
        )}
        <button className="loc-btn" onClick={locate} title="Use my location" disabled={locating || loading}>
          {locating ? <span className="spin-icon">⟳</span> : '📍'}
        </button>
        <button className="search-submit" onClick={handleSearch} disabled={loading || !query.trim()}>
          {loading ? <span className="spin-icon">⟳</span> : 'Go'}
        </button>
        <div className="unit-toggle">
          <button className={unit === 'C' ? 'active' : ''} onClick={() => unit !== 'C' && toggleUnit()}>°C</button>
          <button className={unit === 'F' ? 'active' : ''} onClick={() => unit !== 'F' && toggleUnit()}>°F</button>
        </div>
      </div>

      {showDrop && history.length > 0 && (
        <div className="history-drop glass animate-fadeIn">
          <div className="drop-header">
            <span>Recent</span>
            <button onClick={handleClearHistory}>Clear</button>
          </div>
          {history.map((h, i) => (
            <button key={i} className="history-item" onClick={() => pickHistory(h.displayName)}>
              <span className="hi-icon">🕐</span>
              <span className="hi-name">{h.displayName}</span>
              <span className="hi-country">{h.country}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
