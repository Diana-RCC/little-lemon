import React from 'react';

const HighlightsSection = () => {
    const specials = [
        {
            title: "Greek Salad",
            price: "$12.99",
            desc: "Crispy lettuce, peppers, olives, Chicago style feta cheese, garnished with crunchy garlic and rosemary croutons.", 
            img: "/greeksalad.jpg"
        },
        {
            title: "Bruschetta",
            price: "$7.99",
            desc: "Our Bruschetta is made from grilled bread that has been smeared with garlic and seasoned with salt and olive oil.", 
            img: "/bruchetta.png"
        },
        {
            title: "Lemon Dessert",
            price: "$6.50",
            desc: "This comes straight from grandma's recipe book, every last ingredient has been sourced and is as authentic as can be imagined.", 
            img: "/lemondessert.jpg"
        },
      ];

    return (
      <section className="highlights-section">
        <h2>This Week's Specials</h2>
        <div className="specials-grid">
          {specials.map(special => (
            <article className="special-card" key={special.title}>
              <img 
                src={special.img} 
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