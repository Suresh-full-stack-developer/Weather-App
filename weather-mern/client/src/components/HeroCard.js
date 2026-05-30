import React from 'react';
import { useWeather } from '../context/WeatherContext';
import { dispTemp, wmoEmoji, windDir, getTheme } from '../utils/weather';
import './HeroCard.css';

const HeroCard = () => {
  const { weather, unit } = useWeather();
  const { location, current } = weather;

  const theme = getTheme(current.wmoCode, current.isDay);
  const now = new Date();
  const dateStr = now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

  return (
    <div
      className="hero-card animate-fadeUp"
      style={{ '--theme-from': theme.from, '--theme-to': theme.to, '--theme-accent': theme.accent }}
    >
      <div className="hero-bg-glow" />
      <div className="hero-content">
        <div className="hero-left">
          <div className="city-name">{location.name}</div>
          <div className="city-country">{location.country}</div>
          <div className="date-time">{dateStr} · {timeStr}</div>
          <div className="condition-row">
            <span className="cond-emoji">{wmoEmoji(current.wmoCode)}</span>
            <span className="cond-label">{current.condition.label}</span>
          </div>
        </div>
        <div className="hero-right">
          <div className="temp-display">{dispTemp(current.temp, unit)}</div>
          <div className="feels-like">Feels like {dispTemp(current.feelsLike, unit)}</div>
        </div>
      </div>
    </div>
  );
};

export default HeroCard;
