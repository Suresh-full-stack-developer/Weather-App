import React from 'react';
import { useWeather } from '../context/WeatherContext';
import SearchBar from '../components/SearchBar';
import HeroCard from '../components/HeroCard';
import StatsGrid from '../components/StatsGrid';
import HourlyForecast from '../components/HourlyForecast';
import DailyForecast from '../components/DailyForecast';
import LoadingSkeleton from '../components/LoadingSkeleton';
import './Home.css';

const Orbs = () => (
  <div className="bg-orbs" aria-hidden="true">
    <div className="orb orb1" />
    <div className="orb orb2" />
    <div className="orb orb3" />
  </div>
);

const Placeholder = () => (
  <div className="placeholder animate-fadeUp">
    <div className="placeholder-icon">🌤️</div>
    <h2>Hey Buddy Welcome?</h2>
    <p>Search for any city or tap 📍 to use your current location.</p>
  </div>
);

const ErrorBanner = ({ message, onDismiss }) => (
  <div className="error-banner animate-fadeUp">
    <span>⚠️ {message}</span>
    <button onClick={onDismiss}>✕</button>
  </div>
);

const Home = () => {
  const { weather, loading, error, setError } = useWeather();

  return (
    <div className="home">
      <Orbs />
      <div className="page-container">
        <header className="page-header">
          <div className="logo">Find Weather<span>.</span></div>
          <SearchBar />
        </header>

        <main className="page-main">
          {error && <ErrorBanner message={error} onDismiss={() => setError(null)} />}
          {loading && <LoadingSkeleton />}
          {!loading && !weather && !error && <Placeholder />}
          {!loading && weather && (
            <>
              <HeroCard />
              <StatsGrid />
              <HourlyForecast />
              <DailyForecast />
            </>
          )}
        </main>

        <footer className="page-footer">
          <span>Powered by <a href="https://open-meteo.com" target="_blank" rel="noreferrer">Some One </a></span>
          <span>· Built by Developer</span>
        </footer>
      </div>
    </div>
  );
};

export default Home;
