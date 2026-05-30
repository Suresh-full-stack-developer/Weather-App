import React from 'react';
import { useWeather } from '../context/WeatherContext';
import { dispTemp, wmoEmoji, formatDay } from '../utils/weather';
import './DailyForecast.css';

const DailyForecast = () => {
  const { weather, unit } = useWeather();

  return (
    <div className="daily-section animate-fadeUp" style={{ animationDelay: '300ms' }}>
      <div className="section-header">
        <h2 className="section-title">7-Day Forecast</h2>
      </div>
      <div className="daily-list">
        {weather.daily.map((day, i) => {
          const pct = day.precipProb ?? 0;
          const range = day.tempMax - day.tempMin;
          return (
            <div key={day.date} className="day-row glass">
              <div className="day-info">
                <span className="day-name">{formatDay(day.date, i)}</span>
                <span className="day-desc">{day.condition.label}</span>
              </div>
              <div className="day-precip">{pct > 0 ? `💧 ${pct}%` : ''}</div>
              <div className="day-bar-wrap">
                <span className="temp-lo">{dispTemp(day.tempMin, unit)}</span>
                <div className="temp-bar">
                  <div
                    className="temp-fill"
                    style={{
                      left: '0%',
                      width: '100%',
                      opacity: Math.min(0.9, 0.4 + range / 30)
                    }}
                  />
                </div>
                <span className="temp-hi">{dispTemp(day.tempMax, unit)}</span>
              </div>
              <div className="day-icon">{wmoEmoji(day.wmoCode)}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default DailyForecast;
