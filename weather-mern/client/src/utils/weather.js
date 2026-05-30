// Temperature conversions
export const toF = (c) => Math.round(c * 9 / 5 + 32);
export const dispTemp = (c, unit) =>
  unit === 'F' ? `${toF(c)}°F` : `${Math.round(c)}°C`;

// Wind direction arrow
const DIRS = ['N','NE','E','SE','S','SW','W','NW'];
export const windDir = (deg) => DIRS[Math.round(deg / 45) % 8];

// WMO code → emoji
const EMOJI = {
  0:'☀️',1:'🌤️',2:'⛅',3:'☁️',
  45:'🌫️',48:'🌫️',
  51:'🌦️',53:'🌦️',55:'🌧️',
  61:'🌧️',63:'🌧️',65:'🌧️',
  71:'🌨️',73:'❄️',75:'❄️',77:'🌨️',
  80:'🌦️',81:'🌧️',82:'⛈️',
  85:'🌨️',86:'❄️',
  95:'⛈️',96:'⛈️',99:'⛈️'
};
export const wmoEmoji = (code) => EMOJI[code] ?? '🌡️';

// Gradient theme based on weather + is_day
export const getTheme = (wmoCode, isDay) => {
  if (!isDay) return { from: '#0a0f1e', to: '#131929', accent: '#7ba7d8' };
  if ([95,96,99].includes(wmoCode)) return { from: '#0d1520', to: '#1a2535', accent: '#a78bfa' };
  if ([61,63,65,80,81,82].includes(wmoCode)) return { from: '#0d1a22', to: '#1a2a38', accent: '#60a5fa' };
  if ([71,73,75,77,85,86].includes(wmoCode)) return { from: '#111827', to: '#1f2d40', accent: '#bfdbfe' };
  if ([45,48].includes(wmoCode)) return { from: '#111520', to: '#1e2535', accent: '#94a3b8' };
  if ([2,3].includes(wmoCode)) return { from: '#0f1525', to: '#1a2535', accent: '#93c5fd' };
  return { from: '#091525', to: '#0f2137', accent: '#5eb0f5' }; // clear/sunny
};

// Format hour label
export const formatHour = (timeStr) => {
  const d = new Date(timeStr);
  return d.toLocaleTimeString('en-US', { hour: 'numeric', hour12: true });
};

// Format day label
export const formatDay = (dateStr, index) => {
  if (index === 0) return 'Today';
  if (index === 1) return 'Tomorrow';
  return new Date(dateStr + 'T12:00:00').toLocaleDateString('en-US', { weekday: 'short' });
};

// UV index label
export const uvLabel = (uv) => {
  if (uv <= 2) return { label: 'Low', color: '#4ade80' };
  if (uv <= 5) return { label: 'Moderate', color: '#fbbf24' };
  if (uv <= 7) return { label: 'High', color: '#fb923c' };
  if (uv <= 10) return { label: 'Very High', color: '#f87171' };
  return { label: 'Extreme', color: '#e879f9' };
};

// Visibility label
export const visLabel = (meters) => {
  if (!meters && meters !== 0) return 'N/A';
  const km = meters / 1000;
  if (km >= 10) return 'Excellent';
  if (km >= 5) return 'Good';
  if (km >= 2) return 'Moderate';
  return 'Poor';
};
