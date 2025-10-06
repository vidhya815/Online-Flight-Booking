import React, { useState } from 'react';

const FlightList = ({ flights, onSelectFlight }) => {
  const [searchFrom, setSearchFrom] = useState("");
  const [searchTo, setSearchTo] = useState("");
  const [date, setDate] = useState("");

  // Find cheapest flight price
  const cheapestPrice = Math.min(...flights.map(f => f.price));

  // Filter flights by city
  const filteredFlights = flights.filter(
    f =>
      f.from.toLowerCase().includes(searchFrom.toLowerCase()) &&
      f.to.toLowerCase().includes(searchTo.toLowerCase())
  );

  return (
    <div className="flight-list-container">
      <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
        <input
          type="text"
          placeholder="From"
          value={searchFrom}
          onChange={e => setSearchFrom(e.target.value)}
        />
        <input
          type="text"
          placeholder="To"
          value={searchTo}
          onChange={e => setSearchTo(e.target.value)}
        />
        <input
          type="date"
          value={date}
          onChange={e => setDate(e.target.value)}
        />
      </div>

      {filteredFlights.length === 0 ? (
        <p>No flights found.</p>
      ) : (
        <ul>
          {filteredFlights.map(flight => (
            <li key={flight.id} className={flight.price === cheapestPrice ? "cheapest" : ""}>
              <div>
                <strong>{flight.airline}</strong> | 
                <span className="city-tag">{flight.from}</span> → 
                <span className="city-tag">{flight.to}</span>
                <br />
                Departure: {flight.departure} | Arrival: {flight.arrival} | ₹{flight.price}
                {flight.price === cheapestPrice && <span className="cheapest-tag">Cheapest</span>}
              </div>
              <button onClick={() => onSelectFlight(flight)}>Book</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default FlightList;
