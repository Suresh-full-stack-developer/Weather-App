import React from 'react';
import { useWeather } from '../context/WeatherContext';
import { windDir, uvLabel, visLabel } from '../utils/weather';
import './StatsGrid.css';

const Stat = ({ icon, label, value, sub, delay }) => (
  <div className="stat-card glass animate-fadeUp" style={{ animationDelay: `${delay}ms` }}>
    <div className="stat-top">
      <span className="stat-icon">{icon}</span>
      <span className="stat-label">{label}</span>
    </div>
    <div className="stat-value">{value}</div>
    {sub && <div className="stat-sub">{sub}</div>}
  </div>
);

const StatsGrid = () => {
  const { weather } = useWeather();
  const c = weather.current;
  const daily = weather.daily[0];
  const { label: uvLbl, color: uvColor } = uvLabel(daily.uvIndex);
  const visLbl = visLabel(c.visibility);

  const stats = [
    { icon: '💧', label: 'Humidity',   value: `${c.humidity}%`,                   sub: c.humidity > 70 ? 'High' : c.humidity > 40 ? 'Comfortable' : 'Dry' },
    { icon: '🌬️', label: 'Wind',       value: `${Math.round(c.windSpeed)} km/h`,   sub: `${windDir(c.windDir)} direction` },
    { icon: '🔵', label: 'Pressure',   value: `${Math.round(c.pressure)}`,          sub: 'hPa' },
    { icon: '👁️', label: 'Visibility', value: c.visibility != null ? `${(c.visibility/1000).toFixed(1)} km` : 'N/A', sub: visLbl },
    { icon: '🌅', label: 'Sunrise',    value: new Date(daily.sunrise).toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit'}), sub: 'Local time' },
    { icon: '🌇', label: 'Sunset',     value: new Date(daily.sunset).toLocaleTimeString('en-US',{hour:'2-digit',minute:'2-digit'}),  sub: 'Local time' },
    { icon: '☀️', label: 'UV Index',   value: `${daily.uvIndex ?? 'N/A'}`,          sub: <span style={{ color: uvColor }}>{uvLbl}</span> },
    { icon: '💨', label: 'Max Wind',   value: `${Math.round(daily.windMax ?? 0)} km/h`, sub: 'Today\'s peak' },
  ];

  return (
    <div className="stats-grid">
      {stats.map((s, i) => (
        <Stat key={s.label} {...s} delay={i * 50} />
      ))}
    </div>
  );
};

export default StatsGrid;
