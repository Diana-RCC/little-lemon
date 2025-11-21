import React from 'react';

const HighlightsSection = () => {
    const specials = [
      { title: "Greek Salad", price: "$12.99", desc: "Crispy lettuce, peppers, olives, Chicago style feta cheese, crunchy garlic and rosemary croutons.", img: "Greek+Salad" },
      { title: "Bruschetta", price: "$7.99", desc: "Grilled bread smeared with garlic, seasoned with salt and olive oil.", img: "Bruschetta" },
      { title: "Lemon Dessert", price: "$6.50", desc: "From grandma's recipe book, authentic ingredients and a perfect tangy sweetness.", img: "Lemon+Dessert" },
    ];
  
    return (
      <section className="highlights-section">
        <h2>This Week's Specials</h2>
        <div className="specials-grid">
          {specials.map(special => (
            <article className="special-card" key={special.title}>
              <img 
                src={`https://placehold.co/250x150/495E57/fff?text=${special.img}`} 
                alt={special.title}
                onError={(e) => { e.target.src = 'https://placehold.co/250x150/999/fff?text=Placeholder'; }}
              />
              <div className="card-header">
                <h4>{special.title}</h4>
                <span className="price">{special.price}</span>
              </div>
              <p>{special.desc}</p>
              <button className="btn-secondary">Order Delivery</button>
            </article>
          ))}
        </div>
      </section>
    );
  };

  export default HighlightsSection