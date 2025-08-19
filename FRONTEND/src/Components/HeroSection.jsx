import React, { useState } from 'react';
import '../styles/HeroSection.css';

const HeroSection = ({ onSearch }) => {
  const [city, setCity] = useState('');
  const [query, setQuery] = useState('');

  const handleSearch = () => {
    onSearch(query); // pass query up to parent
  };

  return (
    <section className="hero-section">
      <div className="hero-content">
        <h1>Home Services at Your Doorstep</h1>
        <p>Professional, Trusted and Quick</p>

        <div className="search-bar d-flex gap-2 justify-content-center mt-4 flex-wrap">
          <select value={city} onChange={(e) => setCity(e.target.value)}>
            <option value="">Select City</option>
            <option value="Hyderabad">Hyderabad</option>
            <option value="Bangalore">Bangalore</option>
            <option value="Mumbai">Mumbai</option>
            <option value="Delhi">Delhi</option>
          </select>

          <input
            type="text"
            placeholder="Search for services..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          <button className="btn btn-primary" onClick={handleSearch}>
            Search
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
