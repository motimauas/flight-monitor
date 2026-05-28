import React, { useState, useEffect } from 'react';
import './App.css';
import FlightForm from './components/FlightForm';
import AltitudeIndicator from './components/AltitudeIndicator';
import HisIndicator from './components/HisIndicator';
import AdiIndicator from './components/AdiIndicator';

function App() {
  const [viewMode, setViewMode] = useState('visual'); 
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [flightData, setFlightData] = useState({ altitude: 0, his: 0, adi: 0 });

  useEffect(() => {
    const fetchLatestData = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/flight/data/latest');
        if (response.ok) {
          const data = await response.json();
          if (data) {
            setFlightData({ altitude: data.altitude, his: data.his, adi: data.adi });
          }
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchLatestData();
  }, []);

  return (
    <div className="app-container">
      
      {/* תפריט עליון מסודר בדיוק כמו בסקיצה */}
      <div className="top-menu">
        <button className="menu-btn" onClick={() => setViewMode('text')}>TEXT</button>
        <button className="menu-btn" onClick={() => setViewMode('visual')}>VISUAL</button>
        <button className="add-btn" onClick={() => setIsDialogOpen(true)}>+</button>
      </div>

      <div className="display-area">
        {viewMode === 'text' ? (
          /* תצוגת TEXT באליפסות */
          <div className="text-view">
            <div className="oval-display">
              <span>Altitude</span>
              <span>{`{${flightData.altitude}}`}</span>
            </div>
            <div className="oval-display">
              <span>HIS</span>
              <span>{`{${flightData.his}}`}</span>
            </div>
            <div className="oval-display">
              <span>ADI</span>
              <span>{`{${flightData.adi}}`}</span>
            </div>
          </div>
        ) : (
          <div className="visual-view" style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '40px' }}>
            <AltitudeIndicator altitude={flightData.altitude} />
            <HisIndicator his={flightData.his} />
            <AdiIndicator adi={flightData.adi} />
          </div>
        )}
      </div>

      {isDialogOpen && (
        <div className="dialog-overlay" onClick={() => setIsDialogOpen(false)}>
          <div className="dialog-box" onClick={(e) => e.stopPropagation()}>
            <FlightForm closeDialog={() => setIsDialogOpen(false)} />
          </div>
        </div>
      )}
      
    </div>
  );
}

export default App;