"use client";

import React, { useState, useEffect } from "react";
import { api } from "../../lib/api";

interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
}

const About: React.FC = () => {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([
    {
      id: "1",
      name: "Rajesh Sharma",
      role: "Founder & CEO",
      image: "/assets/images/12345.png",
      bio: "With over 15 years of experience in travel industry, Rajesh founded Eazy Travels with a vision to make travel accessible to everyone."
    },
    {
      id: "2",
      name: "Priya Patel",
      role: "Co-Founder & CTO",
      image: "/assets/images/67890.png",
      bio: "Priya brings her tech expertise to create seamless travel experiences through innovative technology solutions."
    },
    {
      id: "3",
      name: "Amit Kumar",
      role: "Head of Operations",
      image: "/assets/images/33333.png",
      bio: "Amit ensures every journey is perfectly executed with attention to detail and customer satisfaction."
    },
    {
      id: "4",
      name: "Neha Singh",
      role: "Head of Customer Experience",
      image: "/assets/images/444444.png",
      bio: "Neha leads our customer service team to provide exceptional support throughout your travel journey."
    }
  ]);

  const handleStartJourney = () => {
    const destinationsSection = document.getElementById('destinations');
    if (destinationsSection) {
      destinationsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToReview = (index: number) => {
    const reviewsScroll = document.getElementById('reviewsScroll');
    if (reviewsScroll) {
      const cardWidth = 350; // Approximate card width including gap
      const scrollPosition = index * (cardWidth * 3); // 3 cards per dot
      reviewsScroll.scrollTo({
        left: scrollPosition,
        behavior: 'smooth'
      });
      
      // Update active dot
      updateActiveDot(index);
    }
  };

  const updateActiveDot = (index: number) => {
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, i) => {
      if (i === index) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  };

  const handleScroll = () => {
    const reviewsScroll = document.getElementById('reviewsScroll');
    if (reviewsScroll) {
      const cardWidth = 350;
      const scrollLeft = reviewsScroll.scrollLeft;
      const currentIndex = Math.round(scrollLeft / (cardWidth * 3));
      updateActiveDot(currentIndex);
    }
  };

  React.useEffect(() => {
    const reviewsScroll = document.getElementById('reviewsScroll');
    if (reviewsScroll) {
      reviewsScroll.addEventListener('scroll', handleScroll);
      return () => {
        reviewsScroll.removeEventListener('scroll', handleScroll);
      };
    }
  }, []);

  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <div className="about-header">
          <h2>About Easy Travels</h2>
          <p>Your trusted partner for unforgettable travel experiences</p>
        </div>

        <div className="about-content">
          <div className="about-text">
            <h3>Our Story</h3>
            <p>
              Founded with a passion for exploration and a commitment to excellence, Easy Travels has been creating 
              memorable journeys for travelers across the globe. We believe that travel should be accessible, 
              enjoyable, and transformative.
            </p>
            <p>
              Our team of experienced travel experts works tirelessly to curate unique experiences that go beyond 
              typical tourist trails. From pristine beaches to majestic mountains, from cultural immersion to 
              adventure sports - we have something for every type of traveler.
            </p>
            
            <button onClick={handleStartJourney} className="btn-start-journey">
              Start Your Journey →
            </button>
          </div>

          <div className="about-stats">
            <div className="stat-item">
              <h4>5000+</h4>
              <p>Happy Travelers</p>
            </div>
            <div className="stat-item">
              <h4>50+</h4>
              <p>Destinations</p>
            </div>
            <div className="stat-item">
              <h4>15+</h4>
              <p>Years Experience</p>
            </div>
            <div className="stat-item">
              <h4>98%</h4>
              <p>Satisfaction Rate</p>
            </div>
          </div>
        </div>

        <div className="why-choose-section">
          <h3>Why Choose Us</h3>
          <div className="services-grid">
            <div className="service-item">
              <div className="service-icon-box">🛡️</div>
              <h4>Safe & Secure</h4>
              <p>Verified partners & secure payments</p>
            </div>
            <div className="service-item">
              <div className="service-icon-box">🏅</div>
              <h4>Best Price Guarantee</h4>
              <p>Best prices with extra discounts</p>
            </div>
            <div className="service-item">
              <div className="service-icon-box">🏠</div>
              <h4>Accommodation</h4>
              <p>Local & overseas stays</p>
            </div>
            <div className="service-item">
              <div className="service-icon-box">📅</div>
              <h4>Travel Planning</h4>
              <p>Expert planning support</p>
            </div>
            <div className="service-item">
              <div className="service-icon-box">🎧</div>
              <h4>24/7 Support</h4>
              <p>Always available for you</p>
            </div>
          </div>
        </div>

        <div className="team-section">
          <h3>Meet Our Team</h3>
          <div className="team-grid">
            {teamMembers.map((member) => (
              <div key={member.id} className="team-card">
                <img src={member.image} alt={member.name} />
                <h4>{member.name}</h4>
                <p className="team-role">{member.role}</p>
                <p className="team-bio">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="reviews-section">
          <div className="destinations-header">
            <h2>What Our Travelers Say</h2>
            <p>Join thousands of happy travelers</p>
          </div>
          <div className="reviews-container">
            <div className="reviews-scroll" id="reviewsScroll">
              <div className="review-card">
                <div className="stars">⭐⭐⭐⭐⭐</div>
                <p>"Amazing travel experience!"</p>
                <div className="reviewer">
                  <div className="reviewer-avatar">SJ</div>
                  <div className="reviewer-info">
                    <div className="reviewer-name">Sarah Johnson</div>
                    <div className="reviewer-location">New York</div>
                  </div>
                </div>
              </div>
              <div className="review-card">
                <div className="stars">⭐⭐⭐⭐⭐</div>
                <p>"Perfectly organized Paris trip."</p>
                <div className="reviewer">
                  <div className="reviewer-avatar">MC</div>
                  <div className="reviewer-info">
                    <div className="reviewer-name">Michael Chen</div>
                    <div className="reviewer-location">Singapore</div>
                  </div>
                </div>
              </div>
              <div className="review-card">
                <div className="stars">⭐⭐⭐⭐⭐</div>
                <p>"Best value Bali package."</p>
                <div className="reviewer">
                  <div className="reviewer-avatar">EW</div>
                  <div className="reviewer-info">
                    <div className="reviewer-name">Emma Williams</div>
                    <div className="reviewer-location">London</div>
                  </div>
                </div>
              </div>
              <div className="review-card">
                <div className="stars">⭐⭐⭐⭐⭐</div>
                <p>"Incredible Japan adventure!"</p>
                <div className="reviewer">
                  <div className="reviewer-avatar">JD</div>
                  <div className="reviewer-info">
                    <div className="reviewer-name">James Davis</div>
                    <div className="reviewer-location">Tokyo</div>
                  </div>
                </div>
              </div>
              <div className="review-card">
                <div className="stars">⭐⭐⭐⭐⭐</div>
                <p>"Romantic Italy getaway!"</p>
                <div className="reviewer">
                  <div className="reviewer-avatar">SR</div>
                  <div className="reviewer-info">
                    <div className="reviewer-name">Sophia Rodriguez</div>
                    <div className="reviewer-location">Rome</div>
                  </div>
                </div>
              </div>
              <div className="review-card">
                <div className="stars">⭐⭐⭐⭐⭐</div>
                <p>"Amazing safari experience!"</p>
                <div className="reviewer">
                  <div className="reviewer-avatar">OB</div>
                  <div className="reviewer-info">
                    <div className="reviewer-name">Oliver Brown</div>
                    <div className="reviewer-location">Kenya</div>
                  </div>
                </div>
              </div>
              <div className="review-card">
                <div className="stars">⭐⭐⭐⭐⭐</div>
                <p>"Unforgettable Dubai luxury!"</p>
                <div className="reviewer">
                  <div className="reviewer-avatar">AK</div>
                  <div className="reviewer-info">
                    <div className="reviewer-name">Ahmed Khan</div>
                    <div className="reviewer-location">Dubai</div>
                  </div>
                </div>
              </div>
              <div className="review-card">
                <div className="stars">⭐⭐⭐⭐⭐</div>
                <p>"Beautiful Swiss Alps tour!"</p>
                <div className="reviewer">
                  <div className="reviewer-avatar">MF</div>
                  <div className="reviewer-info">
                    <div className="reviewer-name">Marie Fischer</div>
                    <div className="reviewer-location">Switzerland</div>
                  </div>
                </div>
              </div>
              <div className="review-card">
                <div className="stars">⭐⭐⭐⭐⭐</div>
                <p>"Amazing Thailand beaches!"</p>
                <div className="reviewer">
                  <div className="reviewer-avatar">PT</div>
                  <div className="reviewer-info">
                    <div className="reviewer-name">Patel Tan</div>
                    <div className="reviewer-location">Thailand</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="review-dots">
              <button className="dot active" onClick={() => scrollToReview(0)}></button>
              <button className="dot" onClick={() => scrollToReview(1)}></button>
              <button className="dot" onClick={() => scrollToReview(2)}></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
