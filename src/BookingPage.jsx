import React, { useState, useEffect } from 'react';
import { initializeTimes, updateTimes } from './utils/bookingApi';


const BookingForm = () => {
  const [formData, setFormData] = useState({
    date: '',
    time: '20:00',
    guests: 1,
    occasion: 'None',
    firstName: '',
    lastName: '',
    email: '',
  });

  const [availableTimes, setAvailableTimes] = useState(initializeTimes());
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    // We only update if a date is actually selected
    if (formData.date) {
        const selectedDate = new Date(formData.date);
        const newTimes = updateTimes(selectedDate);

        setAvailableTimes(newTimes);

        if (!newTimes.includes(formData.time)) {
            setFormData(prev => ({ ...prev, time: newTimes[0] || '' }));
        }
    } else {
        setAvailableTimes(initializeTimes());
    }
  }, [formData.date]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    if (!formData.date || !formData.time || formData.guests < 1 || !formData.firstName || !formData.email) {
        setMessage('Please fill in all required fields.');
        setLoading(false);
        return;
    }

    await new Promise(resolve => setTimeout(resolve, 2000));

    console.log("Reservation Data Submitted:", formData);

    setMessage(`✅ Booking confirmed for ${formData.date} at ${formData.time}! A confirmation email has been sent to ${formData.email}.`);
    setLoading(false);

    setFormData({
        date: '',
        time: '20:00',
        guests: 1,
        occasion: 'None',
        firstName: '',
        lastName: '',
        email: '',
    });
  };

  return (
    <section className="booking-form-container">
      <h3>Reserve Your Table</h3>
      <form onSubmit={handleSubmit} className="reservation-form">

        {}
        <div className="form-group">
          <label htmlFor="res-date">Choose Date*</label>
          <input
            type="date"
            id="res-date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="res-time">Choose Time*</label>
          <select
            id="res-time"
            name="time"
            value={formData.time}
            onChange={handleChange}
            required
          >
            <option value="17:00">17:00</option>
            <option value="18:00">18:00</option>
            <option value="19:00">19:00</option>
            <option value="20:00">20:00</option>
            <option value="21:00">21:00</option>
            <option value="22:00">22:00</option>
          </select>
        </div>

        {}
        <div className="form-group">
          <label htmlFor="guests">Number of Guests*</label>
          <input
            type="number"
            placeholder="1"
            min="1"
            max="10"
            id="guests"
            name="guests"
            value={formData.guests}
            onChange={handleChange}
            required
          />
        </div>

        {}
        <div className="form-group">
          <label htmlFor="occasion">Occasion</label>
          <select
            id="occasion"
            name="occasion"
            value={formData.occasion}
            onChange={handleChange}
          >
            <option>None</option>
            <option>Birthday</option>
            <option>Anniversary</option>
            <option>Engagement</option>
          </select>
        </div>

        {}
        <fieldset className="customer-info-fieldset">
            <legend>Your Details</legend>
            <div className="form-group">
                <label htmlFor="firstName">First Name*</label>
                <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                />
            </div>
            <div className="form-group">
                <label htmlFor="lastName">Last Name</label>
                <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                />
            </div>
            <div className="form-group">
                <label htmlFor="email">Email*</label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />
            </div>
        </fieldset>

        {}
        <div className="submit-area">
            {message && <div className={`form-message ${message.startsWith('✅') ? 'success' : 'error'}`}>{message}</div>}
            <button
                type="submit"
                className="btn-primary form-submit-btn"
                disabled={loading}
            >
                {loading ? 'Processing...' : 'Make Your Reservation'}
            </button>
        </div>

      </form>
    </section>
  );
};


const BookingPage = () => (
  <div className="booking-main">
    <section className="booking-banner">
      <h2>Table Reservation</h2>
      <p>Book your experience at Lemon, instantly and securely.</p>
    </section>
    <BookingForm />
  </div>
);

export default BookingPage;