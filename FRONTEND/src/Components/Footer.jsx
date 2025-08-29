import React from "react";
import "../styles/Footer.css";

const Footer = () => {
  return (
    <footer className="footer pt-5 pb-3">
      <div className="container">
        <div className="row">
          {/* Logo & Description */}
          <div className="col-md-4 mb-4">
            <h4 className="fw-bold footer-logo">ServEase</h4>
            <p className="small footer-desc">
              Your trusted platform to book services easily & reliably.  
              From home cleaning to beauty care, everything at your fingertips.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-2 mb-4">
            <h6 className="fw-bold">Quick Links</h6>
            <ul className="list-unstyled small">
              <li><a href="/" className="footer-link">Home</a></li>
              <li><a href="/services" className="footer-link">Services</a></li>
              <li><a href="/about" className="footer-link">About Us</a></li>
              <li><a href="/contact" className="footer-link">Contact</a></li>
            </ul>
          </div>

          {/* Policies */}
          <div className="col-md-3 mb-4">
            <h6 className="fw-bold">Policies</h6>
            <ul className="list-unstyled small">
              <li><a href="/privacy" className="footer-link">Privacy Policy</a></li>
              <li><a href="/terms" className="footer-link">Terms & Conditions</a></li>
              <li><a href="/refund" className="footer-link">Refund Policy</a></li>
            </ul>
          </div>

          {/* Social Icons */}
          <div className="col-md-3 mb-4 text-md-end">
            <h6 className="fw-bold">Follow Us</h6>
            <div className="d-flex gap-3 justify-content-md-end justify-content-start mt-2">
              <a href="#" className="footer-icon"><i className="bi bi-facebook"></i></a>
              <a href="#" className="footer-icon"><i className="bi bi-instagram"></i></a>
              <a href="#" className="footer-icon"><i className="bi bi-twitter-x"></i></a>
            </div>
          </div>
        </div>

        {/* Bottom Line */}
        <div className="text-center border-top pt-3 mt-3 footer-bottom">
          <p className="mb-0 small">
            &copy; {new Date().getFullYear()} ServEase. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
