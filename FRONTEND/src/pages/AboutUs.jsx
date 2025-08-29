import React from 'react';
import '../styles/AboutUs.css'; 

const AboutUs = () => {
  return (
    <div className="container my-5">
      {/* Heading */}
      <div className="text-center mb-5">
        <h1 className="fw-bold">About ServEase</h1>
        <p className="text-muted fs-5">
          Your trusted platform for booking services anytime, anywhere.
        </p>
      </div>

      {/* Mission & Vision */}
      <div className="row mb-5">
        <div className="col-md-6 mb-4">
          <div className="card h-100 shadow-sm p-4">
            <h3 className="fw-bold">Our Mission</h3>
            <p>
              To simplify the way people access professional services, making booking
              fast, reliable, and convenient.
            </p>
          </div>
        </div>
        <div className="col-md-6 mb-4">
          <div className="card h-100 shadow-sm p-4">
            <h3 className="fw-bold">Our Vision</h3>
            <p>
              To become the most trusted service platform, connecting professionals
              with customers seamlessly.
            </p>
          </div>
        </div>
      </div>

      {/* Company Description */}
      <div className="mb-5">
        <h2 className="fw-bold mb-3">Who We Are</h2>
        <p>
          ServEase is a platform dedicated to connecting users with verified service
          professionals across multiple categories. Whether it’s home maintenance,
          wellness services, or any other professional service, our aim is to
          provide a seamless booking experience.
        </p>
      </div>

      {/* Team Section */}
      {/* <div className="mb-5">
        <h2 className="fw-bold mb-4 text-center">Meet Our Team</h2>
        <div className="row">
          <div className="col-md-3 col-sm-6 mb-4 text-center">
            <img
              src="https://via.placeholder.com/150"
              alt="Team Member"
              className="rounded-circle mb-2"
            />
            <h5 className="fw-bold">Alice Johnson</h5>
            <p className="text-muted">CEO & Founder</p>
          </div>
          <div className="col-md-3 col-sm-6 mb-4 text-center">
            <img
              src="https://via.placeholder.com/150"
              alt="Team Member"
              className="rounded-circle mb-2"
            />
            <h5 className="fw-bold">Bob Smith</h5>
            <p className="text-muted">CTO</p>
          </div>
          <div className="col-md-3 col-sm-6 mb-4 text-center">
            <img
              src="https://via.placeholder.com/150"
              alt="Team Member"
              className="rounded-circle mb-2"
            />
            <h5 className="fw-bold">Clara Lee</h5>
            <p className="text-muted">Head of Operations</p>
          </div>
          <div className="col-md-3 col-sm-6 mb-4 text-center">
            <img
              src="https://via.placeholder.com/150"
              alt="Team Member"
              className="rounded-circle mb-2"
            />
            <h5 className="fw-bold">David Kim</h5>
            <p className="text-muted">Marketing Lead</p>
          </div>
        </div>
      </div> */}
    </div>
  );
};

export default AboutUs;
