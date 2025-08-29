// Services.jsx - Complete Updated Code
import React, { useState, useEffect, useRef } from "react"; 
import { useNavigate } from "react-router-dom";
import { 
  FaStar, 
  FaUserCheck,   
  FaCalendarCheck, 
  FaMoneyBillWave,
  FaChevronLeft,
  FaChevronRight
} from "react-icons/fa";
import axios from "axios";
import service1 from "../assets/service1.jpeg";
import service2 from "../assets/service2.jpeg";
import service3 from "../assets/service3.png";
import service4 from "../assets/service4.jpg";
import "../styles/Services.css";
import Footer from "./Footer";

const Services = () => {
  const navigate = useNavigate();
  const [selectedOption, setSelectedOption] = useState(null);
  const [selectedService, setSelectedService] = useState(null);
  const [mainServices, setMainServices] = useState([]);
  const [features, setFeatures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [scrollPosition, setScrollPosition] = useState(0);
  const popularServicesRef = useRef(null);
  const scrollContainerRef = useRef(null);

  const serviceOptions = [
    "Salon for Women",
    "Spa for Women",
    "Hair Studio for Women",
    "Makeup & Styling Studio",
    "Salon for Men",
    "Massage for Men",
  ];

  const heroImages = [service1, service2, service3, service4];
  const heroOverlayText = [
    "Professional Care",
    "Expert Service",
    "Quality Care",
    "Home Service",
  ];

  // Static fallback features
  const fallbackFeatures = [
    {
      title: "Trusted Experts",
      description: "Verified professionals with high ratings",
      icon: "FaUserCheck",
    },
    {
      title: "Flexible Booking",
      description: "Book services at your convenience",
      icon: "FaCalendarCheck",
    },
    {
      title: "Affordable Pricing",
      description: "Quality service at fair rates",
      icon: "FaMoneyBillWave",
    },
  ];

  // Icon mapping for dynamic icon rendering
  const iconMapping = {
    FaUserCheck: FaUserCheck,
    FaCalendarCheck: FaCalendarCheck,
    FaMoneyBillWave: FaMoneyBillWave,
    FaStar: FaStar,
  };

  // Fetch services from backend
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);

      try {
        const servicesPromise = axios.get("http://localhost:5000/api/services");
        const featuresPromise = Promise.resolve({ data: fallbackFeatures });

        const [servicesRes, featuresRes] = await Promise.all([
          servicesPromise,
          featuresPromise
        ]);

        setMainServices(Array.isArray(servicesRes.data) ? servicesRes.data : []);
        setFeatures(Array.isArray(featuresRes.data) ? featuresRes.data : fallbackFeatures);

      } catch (err) {
        console.error("Error fetching data:", err);
        setError("Failed to load services. Please try again later.");
        setMainServices([]);
        setFeatures(fallbackFeatures);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleServiceSelect = (serviceId) => {
    setSelectedService(serviceId);
  };

  const handleOptionSelect = (index) => {
    setSelectedOption(index);
  };

  // Fixed Navigation handler with proper event handling
// Fixed Navigation handler with proper event handling
const handleBookNow = (serviceId = null, serviceData = null, event = null) => {
  // Prevent event bubbling if called from within a card click handler
  if (event) {
    event.stopPropagation();
  }

  console.log("handleBookNow called with:", { serviceId, serviceData, selectedOption });

  // Case 1: Navigate to specific service booking page
  if (serviceId) {
    navigate(`/book/${serviceId}`, { state: { serviceData } });
    return;
  }

  // Case 2: Navigate with selected service option
  if (selectedOption !== null) {
    navigate("/book/service", {
      state: { serviceName: serviceOptions[selectedOption] }
    });
    return;
  }

  // Case 3: Fallback - scroll to Popular Services section
  popularServicesRef.current?.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
};


  // Scroll functions
  const scrollServices = (direction) => {
    const container = scrollContainerRef.current;
    if (container) {
      const scrollAmount = 300;
      let newPosition = direction === 'left' 
        ? Math.max(0, container.scrollLeft - scrollAmount)
        : Math.min(container.scrollWidth - container.clientWidth, container.scrollLeft + scrollAmount);
      
      container.scrollTo({
        left: newPosition,
        behavior: 'smooth'
      });
      setScrollPosition(newPosition);
    }
  };

  // Update scroll position on manual scroll
  const handleScroll = () => {
    if (scrollContainerRef.current) {
      setScrollPosition(scrollContainerRef.current.scrollLeft);
    }
  };

  if (loading) {
    return (
      <div className="services-loading">
        <div className="loading-spinner"></div>
        <p>Loading services...</p>
      </div>
    );
  }

  // Calculate max scroll left for disabling right button
  const maxScrollLeft = scrollContainerRef.current 
    ? scrollContainerRef.current.scrollWidth - scrollContainerRef.current.clientWidth 
    : 0;

  return (
    <div>
      {/* Hero Section */}
      <div className="services-container">
        {/* Left */}
        <div className="services-left">
          <h1 className="services-title">
            Your Home, <span className="title-highlight">Our Service</span>
          </h1>
          <p className="services-text">
            Get professional services at your doorstep. Book trusted experts
            for cleaning, repairs, beauty, and more.
          </p>
          <p className="services-question">What are you looking for?</p>

          <div className="service-options">
            {serviceOptions.map((option, index) => (
              <div
                key={option}
                className={`option ${
                  selectedOption === index ? "option-selected" : ""
                }`}
                onClick={() => handleOptionSelect(index)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    handleOptionSelect(index);
                  }
                }}
              >
                {option}
              </div>
            ))}
          </div>

          <button 
            className="cta-button"
            onClick={() => handleBookNow()}
            disabled={selectedOption === null}
            title={selectedOption === null ? "Please select a service option first" : ""}
          >
            Book Now <span className="arrow">→</span>
          </button>

          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">10M+</span>
              <span className="stat-label">Happy Customers</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">50K+</span>
              <span className="stat-label">Service Partners</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">100+</span>
              <span className="stat-label">Cities</span>
            </div>
          </div>
        </div>

        {/* Right */}
        <div className="services-right">
          <div className="services-grid">
            {heroImages.map((img, index) => (
              <div key={index} className="image-container">
                <img
                  src={img}
                  alt={heroOverlayText[index] || `Service ${index + 1}`}
                  className={`services-image ${index === 0 ? "tall" : ""}`}
                />
                <div className="image-overlay">
                  <span className="overlay-text">{heroOverlayText[index]}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="error-message">
          <p>{error}</p>
        </div>
      )}

      {/* Popular Services */}
      <div className="services" ref={popularServicesRef}>
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our Popular Services</h2>
            <p className="section-subtitle">
              Choose from a wide range of professional services
            </p>
          </div>

          {mainServices.length === 0 ? (
            <div className="no-services">
              <p>No services available at the moment. Please check back later.</p>
            </div>
          ) : (
            <div className="services-scroll-wrapper">
              {/* Scroll Navigation */}
              <button 
                className="scroll-btn scroll-left"
                onClick={() => scrollServices('left')}
                disabled={scrollPosition === 0}
                aria-label="Scroll left"
              >
                <FaChevronLeft />
              </button>
              
              <button 
                className="scroll-btn scroll-right"
                onClick={() => scrollServices('right')}
                disabled={scrollPosition >= maxScrollLeft}
                aria-label="Scroll right"
              >
                <FaChevronRight />
              </button>

              {/* Scrollable Services Container */}
              <div 
                className="services-scroll-container"
                ref={scrollContainerRef}
                onScroll={handleScroll}
              >
                <div className="services-scroll-content">
                  {mainServices.map((service) => (
                    <div
                      key={service._id}
                      className={`service-card ${
                        selectedService === service._id ? "selected" : ""
                      }`}
                      onClick={() => handleServiceSelect(service._id)}
                      onMouseEnter={(e) =>
                        e.currentTarget.classList.add("hovered")
                      }
                      onMouseLeave={(e) => {
                        if (selectedService !== service._id)
                          e.currentTarget.classList.remove("hovered");
                      }}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          handleServiceSelect(service._id);
                        }
                      }}
                    >
                      <div className="service-image-container">
                        <img
                          src={service.imageUrl || service1}
                          alt={service.title}
                          className="service-image"
                          onError={(e) => {
                            e.target.src = service1; // Fallback image
                          }}
                        />
                        <div className="service-price">
                          ₹{service.price || 'N/A'}
                        </div>
                      </div>

                      <div className="service-content">
                        <h3 className="service-title">{service.title}</h3>
                        <p className="service-description">
                          {service.description || 'Professional service at your doorstep'}
                        </p>

                        <div className="service-meta">
                          <div className="service-rating">
                            <FaStar size={14} className="star-icon" />
                            <span className="rating-text">
                              {service.rating || 4.5}
                            </span>
                          </div>
                          <span className="bookings-text">
                            {service.bookings || 100} bookings
                          </span>
                        </div>

                        {/* Fixed Book Button with proper event handling */}
                        <button 
                          className="book-button" 
                          onClick={(event) => handleBookNow(service._id, service, event)}
                        >
                          Book Now <span className="arrow">→</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Features Section */}
      <div className="features">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Why Choose Us?</h2>
            <p className="section-subtitle">
              We're committed to providing the best service experience
            </p>
          </div>

          <div className="features-grid">
            {features.map((feature, index) => {
              const IconComponent = iconMapping[feature.icon] || FaStar;
              
              return (
                <div key={feature.title || index} className="feature-card">
                  <div className="feature-icon">
                    <IconComponent size={32} />
                  </div>
                  <h3 className="feature-title">{feature.title}</h3>
                  <p className="feature-description">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Services;