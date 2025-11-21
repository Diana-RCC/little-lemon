import React from 'react';


const Footer = () => {
    // Placeholder social and contact links
    const year = new Date().getFullYear();
    return (
      <footer className="footer">
        <div className="footer-content-grid">
          <div className="footer-logo">
            <h3>Lemon 🍋</h3>
            <p>Mediterranean Delights.</p>
          </div>


          <address className="footer-contact">
            <h4>Contact Us</h4>
            <p>123 Chicago Ave, Chicago, IL</p>
            <p>Email: <a href="mailto:info@lemon.com">info@lemon.com</a></p>
            <p>Phone: (312) 555-LEMON</p>
          </address>

          <div className="footer-social">
            <h4>Follow</h4>
            <ul>
              <li><a href="#">Facebook</a></li>
              <li><a href="#">Instagram</a></li>
              <li><a href="#">Twitter</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-copyright">
          <p>&copy; {year} Lemon Restaurant. All rights reserved.</p>
        </div>
      </footer>
    );
  };

export default Footer;