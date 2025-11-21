import React from 'react';


const Header = ({ navigate }) => {
    return (
      <header className="header">
        <div className="header-logo" onClick={() => navigate('home')}>
          {/* Placeholder Logo: Use a proper logo image in a real project */}
          <h1>Lemon 🍋</h1>
        </div>
        <nav className="header-nav">
          <ul>
            <li><a href="#" onClick={() => navigate('home')}>Home</a></li>
            <li><a href="#" onClick={() => navigate('menu')}>Menu</a></li>
            <li><a href="#" onClick={() => navigate('about')}>About</a></li>
            <li><a href="#" onClick={() => navigate('contact')}>Contact</a></li>
            <li><button className="nav-book-btn" onClick={() => navigate('booking')}>Book Now</button></li>
          </ul>
        </nav>
      </header>
    );
  };

export default Header