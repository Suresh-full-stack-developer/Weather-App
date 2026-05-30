import React, { useRef } from 'react';
import { useWeather } from '../context/WeatherContext';
import { dispTemp, wmoEmoji, formatHour } from '../utils/weather';
import './HourlyForecast.css';

const HourlyForecast = () => {
  const { weather, unit } = useWeather();
  const scrollRef = useRef(null);

  const now = new Date();
  const hours = weather.hourly
    .filter(h => new Date(h.time) >= now - 3600000)
    .slice(0, 24);

  const scroll = (dir) => {
    scrollRef.current?.scrollBy({ left: dir * 200, behavior: 'smooth' });
  };

  return (
    <div className="forecast-section animate-fadeUp" style={{ animationDelay: '200ms' }}>
      <div className="section-header">
        <h2 className="section-title">Hourly Forecast</h2>
        <div className="scroll-btns">
          <button onClick={() => scroll(-1)}>‹</button>
          <button onClick={() => scroll(1)}>›</button>
        </div>
      </div>
      <div className="hourly-track" ref={scrollRef}>
        {hours.map((h, i) => {
          const isNow = i === 0;
          return (
            <div key={h.time} className={`hour-card glass ${isNow ? 'now' : ''}`}>
              <div className="hour-time">{isNow ? 'Now' : formatHour(h.time)}</div>
              <div className="hour-emoji">{wmoEmoji(h.wmoCode)}</div>
              <div className="hour-temp">{dispTemp(h.temp, unit)}</div>
              {h.precipProb > 0 && (
                <div className="hour-precip">💧 {h.precipProb}%</div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HourlyForecast;
