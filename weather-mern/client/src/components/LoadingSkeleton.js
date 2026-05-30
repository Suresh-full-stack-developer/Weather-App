import React from 'react';
import './LoadingSkeleton.css';

const Skel = ({ w = '100%', h = '20px', r = '10px', mb = '0' }) => (
  <div className="skel" style={{ width: w, height: h, borderRadius: r, marginBottom: mb }} />
);

const LoadingSkeleton = () => (
  <div className="skeleton-wrap animate-fadeIn">
    {/* Hero */}
    <div className="skel-hero glass">
      <div style={{ flex: 1 }}>
        <Skel w="55%" h="60px" r="12px" mb="12px" />
        <Skel w="35%" h="18px" r="8px" mb="8px" />
        <Skel w="28%" h="16px" r="8px" mb="20px" />
        <Skel w="42%" h="22px" r="8px" />
      </div>
      <Skel w="140px" h="120px" r="16px" />
    </div>
    {/* Stats */}
    <div className="skel-stats">
      {[...Array(8)].map((_, i) => (
        <div key={i} className="skel-stat glass">
          <Skel w="40%" h="14px" r="6px" mb="12px" />
          <Skel w="65%" h="32px" r="8px" mb="8px" />
          <Skel w="50%" h="12px" r="6px" />
        </div>
      ))}
    </div>
    {/* Hourly */}
    <div className="skel-hourly">
      {[...Array(8)].map((_, i) => (
        <div key={i} className="skel-hour glass">
          <Skel w="60%" h="12px" r="6px" mb="10px" />
          <Skel w="40px" h="40px" r="50%" mb="10px" />
          <Skel w="70%" h="16px" r="6px" />
        </div>
      ))}
    </div>
  </div>
);

export default LoadingSkeleton;
