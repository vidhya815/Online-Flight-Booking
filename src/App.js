import React, { useState } from 'react';
import './App.css';

import flights from './data/flights';
import FlightList from './components/FlightList';
import FlightBookingForm from './components/FlightBookingForm';

function App() {
  const [selectedFlight, setSelectedFlight] = useState(null);

  const handleSelectFlight = (flight) => setSelectedFlight(flight);
  const handleBack = () => setSelectedFlight(null);

  return (
    <div style={styles.app}>
      <h1 style={styles.header}>✈️ Online Flight Booking</h1>
      {selectedFlight ? (
        <FlightBookingForm flight={selectedFlight} onBack={handleBack} />
      ) : (
        <FlightList flights={flights} onSelectFlight={handleSelectFlight} />
      )}
    </div>
  );
}

const styles = {
  app: {
    fontFamily: 'Arial, sans-serif',
    padding: '20px',
    minHeight: '100vh',
    background: 'linear-gradient(to right, #74ebd5, #ACB6E5)', // 🌈 gradient background
  },
  header: {
    textAlign: 'center',
    color: '#fff',
    marginBottom: '20px',
    textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
  }
};

export default App;
