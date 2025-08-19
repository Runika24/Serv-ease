import React, { useState, useRef } from 'react';
import HeroSection from '../Components/HeroSection';
import ServiceCards from '../Components/ServiceCards';
import Footer from '../Components/Footer'; 
import { useNavigate } from 'react-router-dom'; 
import '../styles/Home.css';

const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const servicesRef = useRef(null);
const navigate = useNavigate(); 
  const scrollToServices = () => {
    if (servicesRef.current) {
      servicesRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };
  
  return (
    <div>
      <HeroSection onSearch={setSearchQuery} />

      <section ref={servicesRef} className="services-section container my-5">
        <h2 className="text-center mb-4">Our Services</h2>
        <ServiceCards searchQuery={searchQuery} />
      </section>

      <section className="features-section text-center py-5 bg-light">
        <div className="container">
          <h2>Why Choose ServEase?</h2>
          <div className="row mt-4">
            <div className="col-md-4">
              <i className="bi bi-shield-lock icon"></i>
              <h5 className="mt-2">Secure & Trusted</h5>
              <p>Background-verified professionals for your safety.</p>
            </div>
            <div className="col-md-4">
              <i className="bi bi-clock-history icon"></i>
              <h5 className="mt-2">Timely Service</h5>
              <p>Quick booking and reliable timings.</p>
            </div>
            <div className="col-md-4">
              <i className="bi bi-star icon"></i>
              <h5 className="mt-2">Quality Guaranteed</h5>
              <p>Top-rated professionals to ensure satisfaction.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="testimonials-section py-5">
        <div className="container">
          <h2 className="text-center mb-4">Happy Customers</h2>
          <div className="row">
            {[
              {
                name: "Priya R.",
                msg: "Excellent cleaning service. Very professional staff.",
                img: "https://randomuser.me/api/portraits/women/1.jpg"
              },
              {
                name: "Anjali S.",
                msg: "Loved the salon service at home. Saved my time!",
                img: "https://randomuser.me/api/portraits/women/2.jpg"
              },
              {
                name: "Rohit K.",
                msg: "Quick repair work. The app is very user-friendly.",
                img: "https://randomuser.me/api/portraits/men/1.jpg"
              }
            ].map(({ name, msg, img }, i) => (
              <div className="col-md-4" key={i}>
                <div className="card p-3 shadow testimonial-card text-center">
                  <img src={img} alt={name} className="rounded-circle mx-auto" width="80" />
                  <p className="mt-3">"{msg}"</p>
                  <h6 className="mt-2">- {name}</h6>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section text-center py-5 bg-primary text-white">
        <div className="container">
          <h2>Ready to book your service?</h2>
      <button  className="btn btn-light btn-lg mt-3"  onClick={() => navigate('/services')}> Explore Services</button>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Home;
