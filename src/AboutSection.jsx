import React from 'react';

const AboutSection = () => (
    <section className="about-section">
      <div className="about-content">
        <h2>Little Lemon</h2>
        <h3>Chicago</h3>
        <p>Little Lemon is a cherished family venture, combining passion and heritage to bring the vibrant flavors of the Mediterranean to Chicago. Our chefs, Mario and Adrian, meticulously recreate traditional dishes passed down through generations, ensuring every meal is a journey.</p>
      </div>
      <div className="about-images">
        <img 
          src="https://placehold.co/200x200/F4CE14/111?text=Chef+Mario" 
          alt="Chef Mario cooking" 
          onError={(e) => { e.target.src = 'https://placehold.co/200x200/999/fff?text=Chef'; }}
        />
        <img 
          src="https://placehold.co/200x200/495E57/fff?text=Chef+Adrian" 
          alt="Chef Adrian cooking" 
          onError={(e) => { e.target.src = 'https://placehold.co/200x200/999/fff?text=Chef'; }}
        />
      </div>
    </section>
  );

  export default AboutSection