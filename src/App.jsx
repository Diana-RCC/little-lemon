import React, { useState, useEffect } from 'react';
import Header from './Header';
import Footer from './Footer';
import HomePage from './Homepage';
import BookingPage from './BookingPage';
import './App.css';

const App = () => {
  const [currentPage, setCurrentPage] = useState('home');

  const navigate = (page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage navigate={navigate} />;
      case 'booking':
        return <BookingPage />;
      case 'menu':
      case 'about':
      case 'contact':
        return <main className="coming-soon-page"><h2>{currentPage.charAt(0).toUpperCase() + currentPage.slice(1)} Coming Soon!</h2><p>Check back later for updates.</p></main>
      default:
        return <HomePage navigate={navigate} />;
    }
  };

  const pageTitle = currentPage === 'booking' ? 'Book a Table | Lemon' : 'Lemon - Fresh Mediterranean Cuisine';

  useEffect(() => {
    document.title = pageTitle;
  }, [pageTitle]);

  // THIS IS THE NECESSARY RETURN (inside the App function)
  return (
    <div className="app-root">
      <Header navigate={navigate} />
      {renderPage()}
      <Footer />
    </div>
  );
};

export default App;
