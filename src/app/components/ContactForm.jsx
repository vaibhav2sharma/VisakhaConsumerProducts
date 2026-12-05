
"use client";

import React from "react";
import { useForm, ValidationError } from "@formspree/react";
import Link from "next/link";
import { FaInstagram, FaWhatsapp, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

const ContactForm = () => {
  const [state, handleSubmit] = useForm("xdoqkwjq");

  if (state.succeeded) {
    return (
      <section className="contact-section">
        <div className="success-card">
          <div className="success-icon">✓</div>
          <span className="section-tag">MESSAGE RECEIVED</span>
          <h1>Thank You!</h1>
          <p className="success-subtitle">
            Your message has been successfully sent to Visakha Consumer Products.
          </p>
          <p className="success-description">
            We appreciate your interest in our products. Our team will review
            your enquiry and get back to you as soon as possible.
            Thank you for choosing Visakha!
          </p>
          <Link href="/" className="contact-button">
            Back to Home <span>→</span>
          </Link>
        </div>

        <style jsx>{styles}</style>
      </section>
    );
  }

  return (
    <section className="contact-section">
      <div className="background-glow glow-one" />
      <div className="background-glow glow-two" />

      <div className="contact-container">
        {/* Heading */}
        <div className="contact-heading">
          <span className="section-tag">LET'S CONNECT</span>
          <h1>
            Get in <span>Touch.</span>
          </h1>
          <p>
            Have a question, business enquiry, or want to know more about our
            products? We'd love to hear from you.
          </p>
        </div>

        {/* Contact content */}
        <div className="contact-grid">
          {/* Contact form */}
          <div className="form-card">
            <div className="card-heading">
              <span className="small-label">WE'RE HERE TO HELP</span>
              <h2>Send us a message</h2>
              <p>Fill in your details and we'll get back to you.</p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="input-grid">
                <div className="form-group">
                  <label htmlFor="firstname">First Name *</label>
                  <input
                    id="firstname"
                    type="text"
                    name="firstname"
                    placeholder="Your first name"
                    required
                  />
                  <ValidationError
                    prefix="First name"
                    field="firstname"
                    errors={state.errors}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="lastname">Last Name *</label>
                  <input
                    id="lastname"
                    type="text"
                    name="lastname"
                    placeholder="Your last name"
                    required
                  />
                  <ValidationError
                    prefix="Last name"
                    field="lastname"
                    errors={state.errors}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="example@email.com"
                    required
                  />
                  <ValidationError
                    prefix="Email"
                    field="email"
                    errors={state.errors}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="number">Phone Number *</label>
                  <input
                    id="number"
                    type="tel"
                    name="number"
                    placeholder="Your phone number"
                    required
                  />
                  <ValidationError
                    prefix="Phone"
                    field="number"
                    errors={state.errors}
                  />
                </div>
              </div>

              <div className="form-group message-group">
                <label htmlFor="message">Your Message *</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Tell us how we can help you..."
                  required
                />
                <ValidationError
                  prefix="Message"
                  field="message"
                  errors={state.errors}
                />
              </div>

              <button
                type="submit"
                className="submit-button"
                disabled={state.submitting}
              >
                {state.submitting ? "Sending..." : "Send Message"}
                <span>→</span>
              </button>

              <p className="form-note">
                Your information will only be used to respond to your enquiry.
              </p>
            </form>
          </div>

          {/* Founder's message */}
          <div className="founder-card">
            <div className="founder-top">
              <span className="founder-tag">A NOTE FROM OUR FOUNDER</span>
              <div className="founder-symbol">V</div>
              <h2>Our Promise to You.</h2>
            </div>

            <div className="founder-message">
              <p>Dear Valued Customers,</p>

              <p>
                I am delighted to extend a warm welcome to you on behalf of
                Visakha Consumer Products. Our vision has always been to
                redefine the way we approach home hygiene, and this passion
                drives our commitment to quality and innovation.
              </p>

              <p>
                Our goal is to provide households with reliable and effective
                cleaning solutions. From machine liquids to detergents, our
                products are developed with the diverse cleaning needs of
                modern homes in mind.
              </p>

              <p>
                Quality and customer satisfaction remain at the heart of
                everything we do. We understand the trust you place in our
                brand, and we continuously strive to improve our products and
                services.
              </p>

              <p>
                Visakha Consumer Products is more than a brand. It is our
                commitment to being your partner in creating cleaner and
                happier homes.
              </p>

              <p>Thank you for choosing Visakha Consumer Products.</p>

              <p className="founder-signature">
                Warm regards,
                <br />
                <strong>Visakha Consumer Products</strong>
              </p>
            </div>

            <div className="founder-divider" />

            {/* Contact details */}
            <div className="contact-details">
              <a href="tel:9136531879" className="detail-item">
                <span className="detail-icon">
                  <FaPhoneAlt />
                </span>
                <span>
                  <small>CALL US</small>
                  <strong>+91 91365 31879</strong>
                </span>
              </a>

              <div className="detail-item">
                <span className="detail-icon">
                  <FaEnvelope />
                </span>
                <span>
                  <small>CONTACT US</small>
                  <strong>Send us your enquiry</strong>
                </span>
              </div>
            </div>

            <div className="social-section">
              <span>CONNECT WITH US</span>
              <div className="social-links">
                <a
                  href="/"
                  aria-label="Instagram"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaInstagram />
                </a>

                <a
                  href="https://wa.me/919136531879"
                  aria-label="WhatsApp"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaWhatsapp />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{styles}</style>
    </section>
  );
};

const styles = `
  .contact-section {
    position: relative;
    overflow: hidden;
    min-height: 100vh;
    padding: 100px 24px;
    background: #070b19;
    color: #fff;
    font-family: inherit;
    isolation: isolate;
  }

  .background-glow {
    position: absolute;
    width: 420px;
    height: 420px;
    border-radius: 50%;
    filter: blur(120px);
    opacity: 0.22;
    z-index: -1;
    pointer-events: none;
    animation: floatGlow 9s ease-in-out infinite alternate;
  }

  .glow-one {
    background: #6738ff;
    top: 5%;
    left: -180px;
  }

  .glow-two {
    background: #00bcd4;
    right: -180px;
    bottom: 5%;
    animation-delay: 2s;
  }

  .contact-container {
    max-width: 1250px;
    margin: 0 auto;
    position: relative;
  }

  .contact-heading {
    text-align: center;
    max-width: 720px;
    margin: 0 auto 65px;
    animation: fadeUp 0.8s ease both;
  }

  .section-tag,
  .small-label,
  .founder-tag {
    display: inline-block;
    color: #8c78ff;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 3px;
    margin-bottom: 18px;
  }

  .contact-heading h1 {
    font-size: clamp(42px, 7vw, 76px);
    line-height: 1.08;
    font-weight: 800;
    letter-spacing: -3px;
    margin: 0;
  }

  .contact-heading h1 span {
    background: linear-gradient(90deg, #8b5cf6, #22d3ee);
    background-clip: text;
    -webkit-background-clip: text;
    color: transparent;
  }

  .contact-heading p {
    color: #a5adc2;
    font-size: 16px;
    line-height: 1.8;
    margin: 22px auto 0;
    max-width: 580px;
  }

  .contact-grid {
    display: grid;
    grid-template-columns: 1.15fr 0.85fr;
    gap: 28px;
    align-items: stretch;
  }

  .form-card,
  .founder-card {
    border: 1px solid rgba(255,255,255,0.09);
    border-radius: 24px;
    padding: 38px;
    background: rgba(18, 25, 48, 0.78);
    backdrop-filter: blur(18px);
    box-shadow: 0 25px 80px rgba(0,0,0,0.2);
    animation: fadeUp 0.9s ease both;
    transition: border-color 0.3s ease, transform 0.3s ease;
  }

  .form-card:hover,
  .founder-card:hover {
    border-color: rgba(139,92,246,0.4);
  }

  .founder-card {
    animation-delay: 0.15s;
    display: flex;
    flex-direction: column;
  }

  .card-heading h2,
  .founder-top h2 {
    font-size: 30px;
    font-weight: 750;
    margin: 0 0 10px;
    letter-spacing: -1px;
  }

  .card-heading p {
    color: #9ca8c0;
    font-size: 14px;
    margin: 0 0 30px;
  }

  .input-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
  }

  .form-group {
    display: flex;
    flex-direction: column;
    margin-bottom: 20px;
  }

  .form-group label {
    color: #dce3f4;
    font-size: 13px;
    font-weight: 600;
    margin-bottom: 9px;
  }

  .form-group input,
  .form-group textarea {
    width: 100%;
    box-sizing: border-box;
    border: 1px solid rgba(255,255,255,0.1);
    background: rgba(5,10,27,0.65);
    border-radius: 11px;
    color: #fff;
    padding: 15px 16px;
    outline: none;
    font-size: 14px;
    font-family: inherit;
    transition: border-color 0.3s ease, box-shadow 0.3s ease,
      background 0.3s ease;
  }

  .form-group input::placeholder,
  .form-group textarea::placeholder {
    color: #64708a;
  }

  .form-group input:focus,
  .form-group textarea:focus {
    border-color: #8b5cf6;
    background: rgba(18,25,48,0.95);
    box-shadow: 0 0 0 4px rgba(139,92,246,0.13);
  }

  .form-group textarea {
    height: 145px;
    resize: vertical;
  }

  .form-group :global(.text-red-600) {
    color: #fca5a5;
    font-size: 12px;
    margin-top: 6px;
  }

  .submit-button {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 18px;
    width: 100%;
    border: none;
    border-radius: 11px;
    padding: 16px 22px;
    color: white;
    font-size: 14px;
    font-weight: 700;
    letter-spacing: 1px;
    cursor: pointer;
    background: linear-gradient(100deg, #7044ed, #2563eb, #06b6d4);
    background-size: 200% auto;
    transition: background-position 0.4s ease, transform 0.3s ease,
      box-shadow 0.3s ease;
  }

  .submit-button:hover:not(:disabled) {
    background-position: right center;
    transform: translateY(-3px);
    box-shadow: 0 12px 30px rgba(59,130,246,0.25);
  }

  .submit-button:disabled {
    opacity: 0.65;
    cursor: not-allowed;
  }

  .submit-button span {
    font-size: 20px;
    transition: transform 0.3s ease;
  }

  .submit-button:hover span {
    transform: translateX(5px);
  }

  .form-note {
    color: #71809c;
    font-size: 11px;
    text-align: center;
    margin-top: 16px;
  }

  .founder-top {
    position: relative;
    margin-bottom: 22px;
  }

  .founder-top h2 {
    font-size: 34px;
    line-height: 1.2;
    max-width: 280px;
  }

  .founder-symbol {
    position: absolute;
    top: 5px;
    right: 0;
    width: 58px;
    height: 58px;
    border-radius: 17px;
    display: grid;
    place-items: center;
    font-size: 30px;
    font-weight: 800;
    background: linear-gradient(135deg, #7548ef, #06b6d4);
    box-shadow: 0 10px 30px rgba(99,102,241,0.3);
  }

  .founder-message {
    color: #aab5ca;
    font-size: 13px;
    line-height: 1.85;
  }

  .founder-message p {
    margin: 0 0 15px;
  }

  .founder-signature {
    color: #dce3f4;
    margin-top: 20px !important;
  }

  .founder-signature strong {
    color: #a78bfa;
  }

  .founder-divider {
    height: 1px;
    background: rgba(255,255,255,0.1);
    margin: 15px 0 25px;
  }

  .contact-details {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .detail-item {
    display: flex;
    align-items: center;
    gap: 14px;
    color: inherit;
    text-decoration: none;
  }

  .detail-icon {
    width: 42px;
    height: 42px;
    border-radius: 12px;
    display: grid;
    place-items: center;
    color: #a78bfa;
    background: rgba(139,92,246,0.13);
    transition: background 0.3s ease, transform 0.3s ease;
  }

  .detail-item:hover .detail-icon {
    background: rgba(139,92,246,0.25);
    transform: scale(1.08);
  }

  .detail-item small {
    display: block;
    color: #7786a3;
    font-size: 10px;
    letter-spacing: 2px;
    margin-bottom: 5px;
  }

  .detail-item strong {
    display: block;
    color: #e5eaf5;
    font-size: 14px;
  }

  .social-section {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: auto;
    padding-top: 30px;
  }

  .social-section > span {
    color: #7786a3;
    font-size: 10px;
    letter-spacing: 2px;
  }

  .social-links {
    display: flex;
    gap: 12px;
  }

  .social-links a {
    display: grid;
    place-items: center;
    width: 40px;
    height: 40px;
    border: 1px solid rgba(255,255,255,0.12);
    border-radius: 50%;
    color: #c4b5fd;
    text-decoration: none;
    font-size: 17px;
    transition: all 0.3s ease;
  }

  .social-links a:hover {
    color: white;
    background: linear-gradient(135deg, #7548ef, #0891b2);
    border-color: transparent;
    transform: translateY(-4px);
  }

  /* Success screen */

  .success-card {
    max-width: 650px;
    margin: 60px auto;
    padding: 55px 40px;
    text-align: center;
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 25px;
    background: rgba(18,25,48,0.85);
    box-shadow: 0 25px 80px rgba(0,0,0,0.25);
    animation: fadeUp 0.8s ease both;
  }

  .success-icon {
    width: 75px;
    height: 75px;
    display: grid;
    place-items: center;
    margin: 0 auto 25px;
    border-radius: 50%;
    color: white;
    font-size: 38px;
    background: linear-gradient(135deg, #7548ef, #06b6d4);
    box-shadow: 0 0 35px rgba(6,182,212,0.25);
  }

  .success-card h1 {
    font-size: 48px;
    margin: 0 0 15px;
    font-weight: 800;
  }

  .success-subtitle {
    color: #dce3f4;
    font-size: 17px;
    line-height: 1.7;
  }

  .success-description {
    color: #9ca8c0;
    font-size: 14px;
    line-height: 1.9;
    margin: 20px 0 30px;
  }

  .contact-button {
    display: inline-flex;
    gap: 20px;
    align-items: center;
    padding: 14px 25px;
    color: white;
    border-radius: 10px;
    text-decoration: none;
    font-size: 13px;
    font-weight: 700;
    background: linear-gradient(100deg, #7044ed, #0891b2);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
  }

  .contact-button:hover {
    transform: translateY(-3px);
    box-shadow: 0 12px 30px rgba(59,130,246,0.25);
  }

  @keyframes fadeUp {
    from {
      opacity: 0;
      transform: translateY(35px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes floatGlow {
    from {
      transform: translate(0, 0) scale(1);
    }
    to {
      transform: translate(35px, -30px) scale(1.15);
    }
  }

  @media (max-width: 900px) {
    .contact-grid {
      grid-template-columns: 1fr;
    }

    .founder-card {
      animation-delay: 0s;
    }
  }

  @media (max-width: 600px) {
    .contact-section {
      padding: 70px 16px;
    }

    .contact-heading {
      margin-bottom: 40px;
    }

    .contact-heading h1 {
      letter-spacing: -2px;
    }

    .form-card,
    .founder-card {
      padding: 25px 20px;
      border-radius: 18px;
    }

    .input-grid {
      grid-template-columns: 1fr;
      gap: 0;
    }

    .founder-top h2 {
      font-size: 29px;
    }

    .founder-symbol {
      width: 48px;
      height: 48px;
      font-size: 24px;
    }

    .success-card {
      padding: 40px 22px;
    }

    .success-card h1 {
      font-size: 38px;
    }

    .social-section {
      gap: 15px;
      flex-wrap: wrap;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .contact-section *,
    .contact-section *::before,
    .contact-section *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      scroll-behavior: auto !important;
      transition-duration: 0.01ms !important;
    }
  }
`;

export default ContactForm;
