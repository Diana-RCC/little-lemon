import React from 'react';


const Header = ({ navigate }) => {
    return (
      <header className="header">
        <div className="header-logo" onClick={() => navigate('home')}>
        <h1>
        Lemon 🍋
          </h1>
        <img
          src="/logo.png"
          alt="Logo"
          onError={(e) => { e.target.src = '/logo.png'; }}
        />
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