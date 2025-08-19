import React from 'react';
import '../styles/Footer.css';

const Footer = () => {
  return (
    <footer className="footer bg-dark text-white py-4">
      <div className="container text-center">
        <p>&copy; {new Date().getFullYear()} ServEase. All Rights Reserved.</p>
        <div className="social-icons mt-2">
          <a href="#" className="text-white me-3"><i className="bi bi-facebook"></i></a>
          <a href="#" className="text-white me-3"><i className="bi bi-instagram"></i></a>
          <a href="#" className="text-white me-3"><i className="bi bi-twitter-x"></i></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
