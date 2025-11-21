import React from 'react';

const TestimonialsSection = () => {
  const testimonials = [
    { rating: "⭐⭐⭐⭐⭐", text: "Highly recommend the Greek Salad! It was amazing.", customer: "Patrick L." },
    { rating: "⭐⭐⭐⭐", text: "Fast service and amazing ambiance. A perfect spot for dinner.", customer: "Alma B." },
    { rating: "⭐⭐⭐⭐⭐", text: "Lemon Dessert is a must-try. I've never had anything like it!", customer: "Maya P." },
    { rating: "⭐⭐⭐⭐", text: "Great place, reasonable prices, and the staff are very friendly.", customer: "Peter R." },
  ];

  return (
    <section className="testimonials-section">
      <h2>Customer Testimonials</h2>
      <div className="testimonials-grid">
        {testimonials.map((t, index) => (
          <article className="testimonial-card" key={index}>
            <p className="rating">{t.rating}</p>
            <p className="testimonial-text">"{t.text}"</p>
            <p className="customer-name">**{t.customer}**</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default TestimonialsSection