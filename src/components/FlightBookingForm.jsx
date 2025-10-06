import React, { useState } from 'react';

const FlightBookingForm = ({ flight, onBack }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [passengers, setPassengers] = useState(1);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setBookingConfirmed(true);
  };

  const totalPrice = flight.price * passengers;

  if (bookingConfirmed) {
    return (
      <div className="flight-booking-container">
        <h2>Booking Confirmed!</h2>
        <p>{name}, your flight with {flight.airline} from {flight.from} to {flight.to} has been booked.</p>
        <p>Passengers: {passengers} | Total Price: ₹{totalPrice}</p>
        <button className="back-button" onClick={onBack}>Back to Flights</button>
      </div>
    );
  }

  return (
    <div className="flight-booking-container">
      <form onSubmit={handleSubmit}>
        <label>Name:</label>
        <input type="text" value={name} onChange={e => setName(e.target.value)} required />
        
        <label>Email:</label>
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} required />

        <label>Passengers:</label>
        <input
          type="number"
          min="1"
          value={passengers}
          onChange={e => setPassengers(parseInt(e.target.value))}
        />

        <p>Total Price: ₹{totalPrice}</p>

        <div>
          <button type="submit">Confirm Booking</button>
          <button type="button" className="back-button" onClick={onBack}>Back</button>
        </div>
      </form>
    </div>
  );
};

export default FlightBookingForm;
