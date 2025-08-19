import React from "react";
import "../styles/Logo.css";

const Logo = () => {
  return (
    <div className="servease-logo d-flex align-items-center gap-3">
      <div className="icon-wrapper position-relative">
        {/* Blue House */}
        <i className="bi bi-house house-icon"></i>
        {/* Green Handshake inside house */}
        <i className="fas fa-handshake handshake-icon"></i>
      </div>

      {/* Brand Text */}
      <span className="servease-text">ServEase</span>
    </div>
  );
};

export default Logo;
