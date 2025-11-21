import React from 'react';

const HeroSection = ({ navigate }) => (
    <section className="hero-section">
      <div className="hero-content">
        <h2>Little Lemon</h2>
        <h3>Chicago</h3>
        <p>We are a family-owned Mediterranean restaurant, focused on traditional recipes served with a modern twist.</p>
        <button className="btn-primary" onClick={() => navigate('booking')}>Book a Table</button>
      </div>
      <div className="hero-image">
        <img 
          src="https://placehold.co/300x350/F4CE14/111?text=Restaurant+Image" 
          alt="Delicious dish served at Lemon restaurant"
          onError={(e) => { e.target.src = 'https://placehold.co/300x350/999/fff?text=Placeholder'; }}
        />
      </div>
    </section>
  );

export default HeroSection