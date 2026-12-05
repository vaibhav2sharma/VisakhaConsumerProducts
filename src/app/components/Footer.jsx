
"use client";

import Link from "next/link";
import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaYoutube,
  FaInstagram,
} from "react-icons/fa";

const Footer = () => {
  const socialLinks = [
    {
      name: "Facebook",
      icon: <FaFacebookF />,
      href: "https://facebook.com",
    },
    {
      name: "Twitter",
      icon: <FaTwitter />,
      href: "https://twitter.com",
    },
    {
      name: "YouTube",
      icon: <FaYoutube />,
      href: "https://youtube.com",
    },
    {
      name: "Instagram",
      icon: <FaInstagram />,
      href: "https://instagram.com",
    },
  ];

  return (
    <footer className="footer-main">
      <div className="footer-glow footer-glow-one" />
      <div className="footer-glow footer-glow-two" />

      <div className="footer-container">

        {/* TOP BRAND SECTION */}
        <div className="footer-brand">
          <div>
            <Link href="/" className="footer-logo">
              VISAKHA<span>.</span>
            </Link>

            <p className="brand-subtitle">CONSUMER PRODUCTS</p>
          </div>

          <p className="brand-description">
            Thoughtful products for everyday cleaning, household care
            and better living. Discover the Visakha difference.
          </p>
        </div>

        <div className="footer-divider" />

        {/* FOOTER LINKS */}
        <div className="footer-content">

          <div className="footer-column">
            <h3>GET STARTED</h3>

            <Link href="/contact">Sign up for email</Link>
            <Link href="/contact">Become a distributor</Link>
            <Link href="/products">Explore products</Link>
          </div>

          <div className="footer-column">
            <h3>GET HELP</h3>

            <Link href="/contact">Order Status</Link>
            <Link href="/contact">Delivery</Link>
            <Link href="/contact">Returns</Link>
            <Link href="/contact">Payment Options</Link>
            <Link href="/contact">Contact Us</Link>
          </div>

          <div className="footer-column">
            <h3>ABOUT VISAKHA</h3>

            <Link href="/about">Our Company</Link>
            <Link href="/about">Our Vision</Link>
            <Link href="/products">Our Products</Link>
            <Link href="/contact">Get in Touch</Link>
          </div>

          {/* SOCIAL SECTION */}
          <div className="footer-social">
            <h3>FOLLOW OUR JOURNEY</h3>

            <p>
              Stay connected with Visakha and discover what's new.
            </p>

            <div className="social-icons">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="social-icon"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* NEWSLETTER / CTA */}
        <div className="footer-cta">
          <div>
            <span className="cta-label">LET'S CONNECT</span>
            <h2>
              Have something
              <span> in mind?</span>
            </h2>
            <p>
              We'd love to hear from you. Connect with our team today.
            </p>
          </div>

          <Link href="/contact" className="footer-contact-button">
            Contact Us <span>↗</span>
          </Link>
        </div>

        {/* BOTTOM BAR */}
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Visakha Consumer Products.
            All Rights Reserved.
          </p>

          <div className="footer-legal">
            <Link href="/contact">Guides</Link>
            <Link href="/contact">Terms of Sale</Link>
            <Link href="/contact">Terms of Use</Link>
            <Link href="/contact">Privacy Policy</Link>
          </div>
        </div>

      </div>

      <style jsx>{`
        .footer-main {
          position: relative;
          overflow: hidden;
          padding: 75px 7% 25px;
          background: #05070d;
          color: #fff;
          border-top: 1px solid rgba(148, 163, 184, 0.12);
        }

        .footer-glow {
          position: absolute;
          width: 350px;
          height: 350px;
          border-radius: 50%;
          filter: blur(110px);
          opacity: 0.14;
          pointer-events: none;
          animation: glowFloat 8s ease-in-out infinite alternate;
        }

        .footer-glow-one {
          background: #7c3aed;
          top: -180px;
          left: -100px;
        }

        .footer-glow-two {
          background: #0891b2;
          right: -120px;
          bottom: -180px;
          animation-delay: 2s;
        }

        .footer-container {
          position: relative;
          z-index: 1;
          max-width: 1350px;
          margin: auto;
        }

        .footer-brand {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 35px;
          margin-bottom: 45px;
        }

        .footer-logo {
          color: white;
          font-size: 39px;
          font-weight: 900;
          letter-spacing: 4px;
          text-decoration: none;
        }

        .footer-logo span {
          color: #22d3ee;
        }

        .brand-subtitle {
          margin-top: 2px;
          color: #22d3ee;
          font-size: 9px;
          letter-spacing: 4px;
          font-weight: 700;
        }

        .brand-description {
          max-width: 390px;
          color: #8995a9;
          font-size: 13px;
          line-height: 1.9;
        }

        .footer-divider {
          width: 100%;
          height: 1px;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(167, 139, 250, 0.45),
            rgba(34, 211, 238, 0.35),
            transparent
          );
          margin-bottom: 48px;
        }

        .footer-content {
          display: grid;
          grid-template-columns: 1fr 1fr 1.3fr 1.5fr;
          gap: 35px;
          margin-bottom: 55px;
        }

        .footer-column,
        .footer-social {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 15px;
        }

        .footer-column h3,
        .footer-social h3 {
          margin-bottom: 8px;
          color: #f8fafc;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .footer-column a {
          color: #8995a9;
          font-size: 13px;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .footer-column a:hover {
          color: #22d3ee;
          transform: translateX(5px);
        }

        .footer-social p {
          max-width: 250px;
          color: #8995a9;
          font-size: 12px;
          line-height: 1.8;
        }

        .social-icons {
          display: flex;
          gap: 12px;
          margin-top: 5px;
        }

        .social-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 43px;
          height: 43px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 14px;
          background: rgba(255, 255, 255, 0.055);
          color: #cbd5e1;
          font-size: 16px;
          text-decoration: none;
          transition: all 0.35s ease;
        }

        .social-icon:hover {
          color: white;
          border-color: #22d3ee;
          background: linear-gradient(135deg, #7c3aed, #0891b2);
          transform: translateY(-7px) rotate(-5deg);
          box-shadow: 0 8px 25px rgba(34, 211, 238, 0.2);
        }

        .footer-cta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 25px;
          padding: 35px 40px;
          margin-bottom: 45px;
          border: 1px solid rgba(167, 139, 250, 0.22);
          border-radius: 22px;
          background:
            radial-gradient(
              circle at 90% 10%,
              rgba(6, 182, 212, 0.12),
              transparent 35%
            ),
            linear-gradient(
              120deg,
              rgba(124, 58, 237, 0.12),
              rgba(15, 23, 42, 0.8)
            );
          box-shadow: 0 15px 50px rgba(0, 0, 0, 0.2);
          transition: border-color 0.3s ease;
        }

        .footer-cta:hover {
          border-color: rgba(34, 211, 238, 0.5);
        }

        .cta-label {
          color: #22d3ee;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 3px;
        }

        .footer-cta h2 {
          margin: 10px 0;
          color: white;
          font-size: clamp(25px, 3vw, 36px);
          font-weight: 850;
          letter-spacing: -1px;
        }

        .footer-cta h2 span {
          color: #a78bfa;
        }

        .footer-cta p {
          color: #8995a9;
          font-size: 12px;
        }

        .footer-contact-button {
          display: inline-flex;
          align-items: center;
          gap: 25px;
          padding: 15px 22px;
          border-radius: 10px;
          background: linear-gradient(110deg, #7c3aed, #0891b2);
          color: white;
          font-size: 12px;
          font-weight: 800;
          text-decoration: none;
          white-space: nowrap;
          box-shadow: 0 8px 25px rgba(124, 58, 237, 0.2);
          transition: all 0.3s ease;
        }

        .footer-contact-button:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 30px rgba(34, 211, 238, 0.2);
        }

        .footer-contact-button span {
          font-size: 17px;
        }

        .footer-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          padding-top: 25px;
          border-top: 1px solid rgba(255, 255, 255, 0.09);
        }

        .footer-bottom p,
        .footer-legal a {
          color: #69768b;
          font-size: 11px;
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .footer-legal {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 22px;
        }

        .footer-legal a:hover {
          color: #22d3ee;
        }

        @keyframes glowFloat {
          from {
            transform: translate(0, 0);
          }
          to {
            transform: translate(35px, 25px);
          }
        }

        @media (max-width: 900px) {
          .footer-content {
            grid-template-columns: repeat(2, 1fr);
            row-gap: 40px;
          }
        }

        @media (max-width: 600px) {
          .footer-main {
            padding: 55px 22px 25px;
          }

          .footer-brand {
            align-items: flex-start;
            flex-direction: column;
            gap: 15px;
          }

          .footer-content {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 35px 20px;
          }

          .footer-column h3,
          .footer-social h3 {
            font-size: 10px;
          }

          .footer-column a {
            font-size: 12px;
          }

          .footer-cta {
            align-items: flex-start;
            flex-direction: column;
            padding: 27px 23px;
            border-radius: 18px;
          }

          .footer-bottom {
            align-items: center;
            flex-direction: column;
            text-align: center;
          }

          .footer-legal {
            gap: 14px;
          }

          .footer-bottom p {
            line-height: 1.8;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .footer-main *,
          .footer-main *::before,
          .footer-main *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
