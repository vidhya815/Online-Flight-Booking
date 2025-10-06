import React, { useState } from 'react';
import FlightList from './components/FlightList';      // ✅ Correct if default export
import FlightBookingForm from './components/FlightBookingForm';

function App() {
  const [selectedFlight, setSelectedFlight] = useState(null);

  const handleSelectFlight = (flight) => {
    setSelectedFlight(flight);
  };

  const handleBack = () => {
    setSelectedFlight(null);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Online Flight Booking</h1>
      {selectedFlight ? (
        <FlightBookingForm flight={selectedFlight} onBack={handleBack} />
      ) : (
        <FlightList flights={flights} onSelectFlight={handleSelectFlight} />
      )}
    </div>
  );
}

export default App;
