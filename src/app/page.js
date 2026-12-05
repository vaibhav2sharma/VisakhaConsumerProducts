
"use client";

import { useEffect } from "react";
import { Provider } from "react-redux";
import Link from "next/link";

import store from "./store/store";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const products = [
  {
    name: "Visakha Detergent Powder",
    category: "FABRIC CARE",
    description:
      "Your everyday cleaning hero. Designed to tackle tough stains while helping preserve the softness and colour of your fabrics.",
    price: "₹300",
    image: "/visakha detergent powder new.jpg",
  },
  {
    name: "Visakha Infinite",
    category: "PREMIUM FABRIC CARE",
    description:
      "A premium laundry cleaning experience designed to help remove stubborn dirt and leave your clothes feeling fresh.",
    price: "₹200",
    image: "/visakha infinite new.jpg",
  },
  {
    name: "Visakha Innovate Lemon Wash",
    category: "LEMON FRESHNESS",
    description:
      "Enjoy a refreshing lemon-inspired cleaning experience that brings freshness to your everyday laundry routine.",
    price: "₹299",
    image: "/visakha innovate lemon wash.jpg",
  },
];

const categories = [
  {
    number: "01",
    icon: "✦",
    title: "Detergent & Fabric Care",
    description:
      "Make laundry day better with cleaning solutions designed for everyday washing. Help tackle dirt, care for fabrics and keep your clothes feeling fresh.",
    tag: "CARE FOR EVERY FIBRE",
  },
  {
    number: "02",
    icon: "✧",
    title: "Disinfectants & Hygiene",
    description:
      "Keep everyday spaces cleaner with household hygiene solutions. Discover products designed to support your regular home-cleaning routine.",
    tag: "CLEANER EVERYDAY SPACES",
  },
  {
    number: "03",
    icon: "◈",
    title: "Home & Surface Cleaning",
    description:
      "From everyday messes to routine household cleaning, discover practical cleaning essentials that help make home care simpler.",
    tag: "FRESHNESS STARTS AT HOME",
  },
];

function LandingPage() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    const elements = document.querySelectorAll(".scroll-reveal");

    elements.forEach((element) => observer.observe(element));

    const cards = document.querySelectorAll(".product-card");

    const handleMouseMove = (event, card) => {
      if (window.matchMedia("(max-width: 768px)").matches) return;

      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      const rotateX = (y - rect.height / 2) / 20;
      const rotateY = (rect.width / 2 - x) / 20;

      card.style.transform = `
        perspective(1000px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        translateY(-10px)
      `;
    };

    const handleMouseLeave = (card) => {
      card.style.transform =
        "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)";
    };

    cards.forEach((card) => {
      const move = (event) => handleMouseMove(event, card);
      const leave = () => handleMouseLeave(card);

      card.addEventListener("mousemove", move);
      card.addEventListener("mouseleave", leave);

      card._moveHandler = move;
      card._leaveHandler = leave;
    });

    return () => {
      observer.disconnect();

      cards.forEach((card) => {
        card.removeEventListener("mousemove", card._moveHandler);
        card.removeEventListener("mouseleave", card._leaveHandler);
      });
    };
  }, []);

  return (
    <main className="visakha-page">
      {/* Animated Background */}
      <div className="bg-animate">
        <div className="orb orb-one" />
        <div className="orb orb-two" />
        <div className="orb orb-three" />
      </div>

      {/* Actual Navbar */}
      <Navbar />

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-label scroll-reveal">
            <span className="hero-dot" />
            VISAKHA CONSUMER PRODUCTS
          </div>

          <h1 className="scroll-reveal">
            A Better Way
            <br />
            To <span>Clean & Care.</span>
          </h1>

          <p className="hero-description scroll-reveal">
            Discover everyday cleaning essentials crafted to bring freshness,
            quality and care into your home. Experience the Visakha difference.
          </p>

          <div className="hero-actions scroll-reveal">
            <Link href="/product" className="primary-button">
              Explore Products <span>↗</span>
            </Link>

            <Link href="/about" className="secondary-button">
              Discover Our Story
            </Link>
          </div>

          <div className="hero-highlights scroll-reveal">
            <div>
              <span className="highlight-icon">✦</span>
              <p>Everyday Essentials</p>
            </div>
            <div>
              <span className="highlight-icon">✧</span>
              <p>Quality Focused</p>
            </div>
            <div>
              <span className="highlight-icon">◈</span>
              <p>Made for Your Home</p>
            </div>
          </div>
        </div>

        <div className="hero-decoration">
          <div className="decoration-ring ring-one" />
          <div className="decoration-ring ring-two" />

          <div className="decoration-center">
            <img
    src="/visakhalogo2.png"
    alt="Visakha SV Logo"
  />
          </div>

          <div className="floating-label label-one">
            QUALITY
          </div>

          <div className="floating-label label-two">
            FRESHNESS
          </div>
        </div>

        <div className="hero-bottom">
          <span>01 / 04</span>
          <span>DISCOVER THE VISAKHA EXPERIENCE</span>
        </div>
      </section>

      {/* BRAND INTRODUCTION */}
      <section className="intro-section">
        <div className="intro-left scroll-reveal">
          <span className="section-label">WELCOME TO VISAKHA</span>
          <h2>
            Everyday cleaning.
            <br />
            <span>Elevated.</span>
          </h2>
        </div>

        <div className="intro-right scroll-reveal">
          <p>
            Your home deserves products that fit seamlessly into everyday
            life. At Visakha Consumer Products, we bring together household
            cleaning essentials designed around cleanliness, freshness and
            convenience.
          </p>

          <Link href="/about" className="text-link">
            Know More About Us <span>→</span>
          </Link>
        </div>
      </section>

      {/* CATEGORY SECTION */}
      <section className="category-section">
        <div className="section-heading scroll-reveal">
          <span className="section-label">WHAT WE DO</span>
          <h2>
            Care for every
            <br />
            <span>corner of your home.</span>
          </h2>
          <p>
            Thoughtful household essentials for cleaner clothes and cleaner
            living spaces.
          </p>
        </div>

        <div className="category-grid">
          {categories.map((item) => (
            <div className="category-card scroll-reveal" key={item.number}>
              <div className="category-top">
                <span className="category-number">{item.number}</span>
                <span className="category-icon">{item.icon}</span>
              </div>

              <div>
                <span className="category-tag">{item.tag}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>

              <Link href="/product" className="category-link">
                Explore Collection <span>↗</span>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* PRODUCT SECTION */}
      <section id="store" className="product-section">
        <div className="section-heading scroll-reveal">
          <span className="section-label">OUR COLLECTION</span>
          <h2>
            Meet your new
            <br />
            <span>cleaning essentials.</span>
          </h2>
          <p>
            Explore some of our featured Visakha household cleaning products.
          </p>
        </div>

        <div className="product-grid">
          {products.map((product, index) => (
            <article className="product-card scroll-reveal" key={product.name}>
              <div className="product-image">
                <img src={product.image} alt={product.name} />

                <span className="product-number">
                  0{index + 1}
                </span>

                <span className="image-overlay">
                  VISAKHA COLLECTION
                </span>
              </div>

              <div className="product-content">
                <span className="product-category">
                  {product.category}
                </span>

                <h3>{product.name}</h3>

                <p>{product.description}</p>

                <div className="product-bottom">
                  <span className="product-price">{product.price}</span>

                  <Link href="/product" className="product-button">
                    Discover <span>↗</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="all-products scroll-reveal">
          <Link href="/product" className="primary-button">
            View All Products <span>→</span>
          </Link>
        </div>
      </section>

      {/* DETERGENT SECTION */}
      <section className="feature-section detergent-section">
        <div className="feature-visual scroll-reveal">
          <div className="feature-glow" />
          <div className="feature-symbol">
            <span>✦</span>
            <strong>FABRIC</strong>
            <small>CARE COLLECTION</small>
          </div>
          <div className="feature-circle circle-one" />
          <div className="feature-circle circle-two" />
        </div>

        <div className="feature-content scroll-reveal">
          <span className="section-label">01 — FABRIC CARE</span>
          <h2>
            Give your
            <br />
            clothes the
            <span> care they deserve.</span>
          </h2>

          <p>
            Laundry is part of everyday life. The right detergent makes
            cleaning your clothes a more convenient routine. Explore Visakha
            detergent products designed to help tackle everyday dirt while
            caring for your fabrics.
          </p>

          <ul className="feature-list">
            <li><span>✦</span> Everyday laundry cleaning</li>
            <li><span>✦</span> Designed for regular fabric care</li>
            <li><span>✦</span> Freshness for your laundry routine</li>
          </ul>

          <Link href="/product" className="primary-button">
            Explore Detergents <span>↗</span>
          </Link>
        </div>
      </section>

      {/* DISINFECTANT SECTION */}
      <section className="feature-section disinfect-section">
        <div className="feature-content scroll-reveal">
          <span className="section-label">02 — HOME HYGIENE</span>

          <h2>
            A cleaner home.
            <br />
            A fresher
            <span> everyday.</span>
          </h2>

          <p>
            Everyday surfaces deserve regular attention. Build a cleaning
            routine that helps maintain hygienic living spaces with suitable
            household cleaning and disinfectant products.
          </p>

          <ul className="feature-list">
            <li><span>✦</span> Everyday surface cleaning</li>
            <li><span>✦</span> Household hygiene essentials</li>
            <li><span>✦</span> Cleaning solutions for daily routines</li>
          </ul>

          <Link href="/product" className="primary-button">
            Explore Cleaning Range <span>↗</span>
          </Link>
        </div>

        <div className="feature-visual hygiene-visual scroll-reveal">
          <div className="feature-glow" />
          <div className="feature-symbol">
            <span>◈</span>
            <strong>PURE</strong>
            <small>HOME HYGIENE</small>
          </div>
          <div className="feature-circle circle-one" />
          <div className="feature-circle circle-two" />
        </div>
      </section>

      {/* WHY VISAKHA */}
      <section className="why-section">
        <div className="section-heading scroll-reveal">
          <span className="section-label">THE VISAKHA DIFFERENCE</span>
          <h2>
            More than cleaning.
            <br />
            <span>It's everyday care.</span>
          </h2>
        </div>

        <div className="why-grid">
          <div className="why-card scroll-reveal">
            <div className="why-icon">✧</div>
            <h3>Quality Focused</h3>
            <p>
              We focus on household essentials that make everyday cleaning
              more convenient.
            </p>
          </div>

          <div className="why-card scroll-reveal">
            <div className="why-icon">◈</div>
            <h3>Everyday Solutions</h3>
            <p>
              Products for the cleaning and care routines that keep your home
              running smoothly.
            </p>
          </div>

          <div className="why-card scroll-reveal">
            <div className="why-icon">✦</div>
            <h3>Customer First</h3>
            <p>
              We aim to make choosing and discovering household cleaning
              essentials simple.
            </p>
          </div>

          <div className="why-card scroll-reveal">
            <div className="why-icon">❋</div>
            <h3>Growing Together</h3>
            <p>
              Building connections with customers and distribution partners
              through our product range.
            </p>
          </div>
        </div>
      </section>

      {/* DISTRIBUTOR CTA */}
      <section className="cta-section">
        <div className="cta-content scroll-reveal">
          <span className="section-label">GROW WITH VISAKHA</span>

          <h2>
            Let's build a
            <br />
            <span>cleaner tomorrow.</span>
          </h2>

          <p>
            Interested in becoming a Visakha distributor or learning more
            about our products? We'd love to connect with you.
          </p>

          <Link href="/contact" className="primary-button">
            Connect With Us <span>↗</span>
          </Link>
        </div>
      </section>

      {/* Existing Footer */}
      <Footer />

      {/* INLINE CSS */}
      <style jsx>{`
        .visakha-page {
          --primary: #6366f1;
          --secondary: #a855f7;
          --dark: #0f172a;
          --card: #1e293b;
          --light: #f8fafc;
          --muted: #94a3b8;
          --accent: #22d3ee;
          --border: rgba(255, 255, 255, 0.1);

          background: var(--dark);
          color: var(--light);
          min-height: 100vh;
          position: relative;
          overflow: hidden;
          font-family: Inter, Arial, sans-serif;
        }

        .visakha-page * {
          box-sizing: border-box;
        }

        .visakha-page a {
          text-decoration: none;
        }

        /* BACKGROUND */

        .bg-animate {
          position: fixed;
          inset: 0;
          z-index: 0;
          pointer-events: none;
          overflow: hidden;
          background: radial-gradient(
            circle at 50% 30%,
            #1e1b4b 0%,
            #0f172a 75%
          );
        }

        .orb {
          position: absolute;
          width: 430px;
          height: 430px;
          border-radius: 50%;
          filter: blur(100px);
          opacity: 0.15;
          animation: float 22s infinite linear;
        }

        .orb-one {
          top: 5%;
          left: -10%;
          background: var(--primary);
        }

        .orb-two {
          top: 40%;
          right: -10%;
          background: var(--accent);
          animation-delay: -7s;
        }

        .orb-three {
          bottom: 0;
          left: 35%;
          background: var(--secondary);
          animation-delay: -12s;
        }

        @keyframes float {
          0% {
            transform: translate(-10%, -10%) scale(1);
          }
          50% {
            transform: translate(40%, 30%) scale(1.2);
          }
          100% {
            transform: translate(-10%, -10%) scale(1);
          }
        }

        /* HERO */

        .hero {
          min-height: 760px;
          height: 88vh;
          max-height: 950px;
          padding: 80px 8%;
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          overflow: hidden;
        }

        .hero-content {
          max-width: 760px;
          position: relative;
          z-index: 3;
        }

        .hero-label {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          padding: 12px 20px;
          border: 1px solid var(--border);
          border-radius: 50px;
          background: rgba(255,255,255,0.04);
          color: #cbd5e1;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 3px;
          margin-bottom: 35px;
        }

        .hero-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--accent);
          box-shadow: 0 0 15px var(--accent);
        }

        .hero h1 {
          font-size: clamp(3.5rem, 7vw, 6.5rem);
          font-weight: 900;
          letter-spacing: -5px;
          line-height: 1.02;
          margin: 0 0 30px;
        }

        .hero h1 span,
        .section-heading h2 span,
        .intro-left h2 span,
        .feature-content h2 span,
        .cta-content h2 span {
          background: linear-gradient(90deg, #818cf8, #c084fc, #22d3ee);
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .hero-description {
          max-width: 570px;
          font-size: 17px;
          color: var(--muted);
          line-height: 1.9;
          margin-bottom: 35px;
        }

        .hero-actions {
          display: flex;
          align-items: center;
          gap: 18px;
          flex-wrap: wrap;
        }

        .primary-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 18px;
          padding: 16px 25px;
          border-radius: 12px;
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          color: white;
          font-weight: 700;
          font-size: 14px;
          transition: 0.35s ease;
          box-shadow: 0 10px 30px rgba(99,102,241,0.25);
        }

        .primary-button:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 35px rgba(99,102,241,0.45);
        }

        .secondary-button {
          padding: 15px 22px;
          border: 1px solid var(--border);
          border-radius: 12px;
          color: #cbd5e1;
          font-size: 14px;
          transition: 0.3s;
        }

        .secondary-button:hover {
          border-color: var(--accent);
          color: var(--accent);
        }

        .hero-highlights {
          display: flex;
          gap: 30px;
          flex-wrap: wrap;
          margin-top: 65px;
        }

        .hero-highlights > div {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .hero-highlights p {
          font-size: 12px;
          color: #94a3b8;
        }

        .highlight-icon {
          color: var(--accent);
          font-size: 19px;
        }

        .hero-decoration {
          position: absolute;
          width: 440px;
          height: 440px;
          right: 7%;
          top: 50%;
          transform: translateY(-50%);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .decoration-ring {
          position: absolute;
          border: 1px solid rgba(129,140,248,0.2);
          border-radius: 50%;
        }

        .ring-one {
          width: 390px;
          height: 390px;
          animation: rotate 30s linear infinite;
        }

        .ring-two {
          width: 290px;
          height: 290px;
          border-style: dashed;
          animation: rotate 40s linear infinite reverse;
        }

        @keyframes rotate {
          to {
            transform: rotate(360deg);
          }
        }
.decoration-center {
  width: 190px;
  height: 190px;
  border-radius: 50%;
  background: linear-gradient(145deg, #6366f1, #a855f7);
  box-shadow: 0 0 100px rgba(99, 102, 241, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  animation: logo-glow 4s ease-in-out infinite;
}

.decoration-center img {
  width: 125px;
  height: 125px;
  object-fit: contain;
  border-radius: 50%;
}

@keyframes logo-glow {
  0%, 100% {
    box-shadow: 0 0 70px rgba(99, 102, 241, 0.35);
  }

  50% {
    box-shadow: 0 0 110px rgba(168, 85, 247, 0.6);
  }
}


        
        .floating-label {
          position: absolute;
          padding: 12px 20px;
          border: 1px solid var(--border);
          border-radius: 12px;
          background: rgba(30,41,59,0.8);
          backdrop-filter: blur(10px);
          color: var(--accent);
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .label-one {
          top: 45px;
          right: 0;
        }

        .label-two {
          bottom: 45px;
          left: 0;
        }

        .hero-bottom {
          position: absolute;
          bottom: 30px;
          left: 8%;
          right: 8%;
          display: flex;
          justify-content: space-between;
          color: #64748b;
          font-size: 10px;
          letter-spacing: 3px;
        }

        /* INTRO */

        .intro-section {
          position: relative;
          z-index: 1;
          padding: 120px 9%;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: center;
          background: rgba(30,41,59,0.45);
          border-top: 1px solid var(--border);
          border-bottom: 1px solid var(--border);
        }

        .section-label {
          color: var(--accent);
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 4px;
        }

        .intro-left h2 {
          font-size: clamp(2.8rem, 5vw, 4.5rem);
          font-weight: 900;
          letter-spacing: -3px;
          line-height: 1.12;
          margin-top: 25px;
        }

        .intro-right p {
          color: var(--muted);
          font-size: 16px;
          line-height: 2;
          margin-bottom: 30px;
        }

        .text-link {
          color: var(--accent);
          font-size: 14px;
          font-weight: 700;
          display: inline-flex;
          gap: 15px;
          transition: 0.3s;
        }

        .text-link:hover {
          gap: 23px;
        }

        /* SECTION HEADINGS */

        .category-section,
        .product-section,
        .why-section {
          position: relative;
          z-index: 1;
          padding: 120px 8%;
        }

        .section-heading {
          text-align: center;
          margin-bottom: 70px;
        }

        .section-heading h2 {
          font-size: clamp(2.5rem, 5vw, 4rem);
          font-weight: 900;
          line-height: 1.15;
          letter-spacing: -2px;
          margin: 22px 0;
        }

        .section-heading > p {
          color: var(--muted);
          line-height: 1.8;
          font-size: 15px;
        }

        /* CATEGORY */

        .category-grid {
          max-width: 1250px;
          margin: auto;
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 25px;
        }

        .category-card {
          min-height: 390px;
          padding: 35px;
          border-radius: 22px;
          border: 1px solid var(--border);
          background: linear-gradient(145deg, #1e293b, #141e32);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          transition: 0.4s ease;
        }

        .category-card:hover {
          transform: translateY(-10px);
          border-color: var(--primary);
          box-shadow: 0 25px 50px rgba(0,0,0,0.3);
        }

        .category-top {
          display: flex;
          justify-content: space-between;
        }

        .category-number {
          color: #64748b;
          font-size: 13px;
          letter-spacing: 3px;
        }

        .category-icon {
          width: 50px;
          height: 50px;
          border-radius: 15px;
          display: grid;
          place-items: center;
          background: rgba(99,102,241,0.15);
          color: var(--accent);
          font-size: 25px;
        }

        .category-tag {
          color: var(--accent);
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .category-card h3 {
          font-size: 22px;
          font-weight: 800;
          margin: 18px 0 12px;
        }

        .category-card p {
          font-size: 13px;
          color: var(--muted);
          line-height: 1.9;
        }

        .category-link {
          color: #c4b5fd;
          font-size: 13px;
          font-weight: 700;
          display: flex;
          justify-content: space-between;
          padding-top: 22px;
          border-top: 1px solid var(--border);
          margin-top: 25px;
        }

        /* PRODUCTS */

        .product-section {
          background: rgba(30,41,59,0.3);
          border-top: 1px solid var(--border);
          border-bottom: 1px solid var(--border);
        }

        .product-grid {
          max-width: 1250px;
          margin: auto;
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 30px;
          perspective: 1500px;
        }

        .product-card {
          padding: 18px;
          border-radius: 24px;
          background: #1e293b;
          border: 1px solid var(--border);
          transition: transform 0.3s ease, border-color 0.4s, box-shadow 0.4s;
          transform-style: preserve-3d;
          will-change: transform;
        }

        .product-card:hover {
          border-color: var(--primary);
          box-shadow: 0 30px 60px rgba(0,0,0,0.4);
        }

        .product-image {
          width: 100%;
          height: 300px;
          border-radius: 17px;
          overflow: hidden;
          background: #0f172a;
          position: relative;
          transform: translateZ(25px);
        }

        .product-image img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          padding: 15px;
          transition: transform 0.6s;
        }

        .product-card:hover .product-image img {
          transform: scale(1.08);
        }

        .product-number {
          position: absolute;
          top: 15px;
          left: 15px;
          padding: 8px 12px;
          border-radius: 8px;
          background: rgba(15,23,42,0.85);
          font-size: 11px;
        }

        .image-overlay {
          position: absolute;
          bottom: 12px;
          right: 12px;
          font-size: 8px;
          letter-spacing: 2px;
          color: #cbd5e1;
          background: rgba(15,23,42,0.8);
          padding: 8px;
          border-radius: 6px;
        }

        .product-content {
          padding: 24px 7px 8px;
          transform: translateZ(15px);
        }

        .product-category {
          color: var(--accent);
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .product-content h3 {
          font-size: 20px;
          margin: 14px 0;
          font-weight: 800;
        }

        .product-content > p {
          font-size: 13px;
          color: var(--muted);
          line-height: 1.8;
          min-height: 95px;
        }

        .product-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-top: 1px solid var(--border);
          padding-top: 20px;
          margin-top: 15px;
        }

        .product-price {
          font-size: 23px;
          color: var(--accent);
          font-weight: 900;
        }

        .product-button {
          color: white;
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          padding: 11px 15px;
          border-radius: 9px;
          font-size: 12px;
          font-weight: 700;
          transition: 0.3s;
        }

        .product-button:hover {
          transform: translateY(-3px);
        }

        .all-products {
          text-align: center;
          margin-top: 55px;
        }

        /* FEATURE SECTIONS */

        .feature-section {
          position: relative;
          z-index: 1;
          padding: 120px 9%;
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 90px;
          border-bottom: 1px solid var(--border);
        }

        .disinfect-section {
          background: rgba(30,41,59,0.35);
        }

        .feature-content h2 {
          font-size: clamp(2.6rem, 4.5vw, 4.2rem);
          line-height: 1.15;
          letter-spacing: -3px;
          font-weight: 900;
          margin: 25px 0;
        }

        .feature-content > p {
          color: var(--muted);
          font-size: 15px;
          line-height: 1.9;
          margin-bottom: 25px;
        }

        .feature-list {
          list-style: none;
          padding: 0;
          margin: 0 0 35px;
        }

        .feature-list li {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #cbd5e1;
          font-size: 13px;
          margin: 16px 0;
        }

        .feature-list li span {
          color: var(--accent);
        }

        .feature-visual {
          min-height: 420px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          border-radius: 30px;
          background: radial-gradient(circle, #312e81 0%, #1e293b 65%);
          border: 1px solid var(--border);
        }

        .hygiene-visual {
          background: radial-gradient(circle, #164e63 0%, #1e293b 65%);
        }

        .feature-glow {
          position: absolute;
          width: 220px;
          height: 220px;
          border-radius: 50%;
          background: var(--primary);
          filter: blur(80px);
          opacity: 0.45;
        }

        .hygiene-visual .feature-glow {
          background: var(--accent);
        }

        .feature-symbol {
          position: relative;
          z-index: 2;
          width: 230px;
          height: 230px;
          border-radius: 50%;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          border: 1px solid rgba(255,255,255,0.2);
          background: rgba(255,255,255,0.06);
          backdrop-filter: blur(15px);
          box-shadow: 0 20px 60px rgba(0,0,0,0.3);
        }

        .feature-symbol span {
          font-size: 55px;
          color: var(--accent);
        }

        .feature-symbol strong {
          font-size: 30px;
          letter-spacing: 4px;
        }

        .feature-symbol small {
          color: #cbd5e1;
          font-size: 9px;
          letter-spacing: 3px;
          margin-top: 8px;
        }

        .feature-circle {
          position: absolute;
          border: 1px solid rgba(255,255,255,0.15);
          border-radius: 50%;
        }

        .circle-one {
          width: 340px;
          height: 340px;
        }

        .circle-two {
          width: 420px;
          height: 420px;
          border-style: dashed;
        }

        /* WHY VISAKHA */

        .why-grid {
          max-width: 1200px;
          margin: auto;
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 20px;
        }

        .why-card {
          padding: 30px 22px;
          border-radius: 20px;
          background: rgba(30,41,59,0.8);
          border: 1px solid var(--border);
          transition: 0.4s;
        }

        .why-card:hover {
          transform: translateY(-8px);
          border-color: var(--primary);
        }

        .why-icon {
          width: 50px;
          height: 50px;
          border-radius: 14px;
          display: grid;
          place-items: center;
          color: var(--accent);
          background: rgba(99,102,241,0.15);
          font-size: 25px;
          margin-bottom: 25px;
        }

        .why-card h3 {
          font-size: 17px;
          margin-bottom: 13px;
        }

        .why-card p {
          color: var(--muted);
          font-size: 12px;
          line-height: 1.9;
        }

        /* CTA */

        .cta-section {
          position: relative;
          z-index: 1;
          padding: 130px 20px;
          text-align: center;
          background: linear-gradient(
            135deg,
            rgba(99,102,241,0.16),
            rgba(168,85,247,0.12),
            rgba(34,211,238,0.08)
          );
          border-top: 1px solid var(--border);
        }

        .cta-content h2 {
          font-size: clamp(2.8rem, 6vw, 5rem);
          font-weight: 900;
          line-height: 1.1;
          letter-spacing: -3px;
          margin: 25px 0;
        }

        .cta-content > p {
          max-width: 600px;
          margin: 0 auto 35px;
          color: var(--muted);
          line-height: 1.9;
          font-size: 15px;
        }

        /* FOOTER */

        :global(.visakha-page footer) {
          position: relative;
          z-index: 1;
          padding-left: 7%;
          padding-right: 7%;
          border-top: 1px solid rgba(255,255,255,0.1);
        }

        /* SCROLL REVEAL */

        .scroll-reveal {
          opacity: 0;
          transform: translateY(40px);
          transition: opacity 0.9s ease, transform 0.9s ease;
        }

        .scroll-reveal.active {
          opacity: 1;
          transform: translateY(0);
        }

        /* RESPONSIVE */

        @media (max-width: 1100px) {
          .hero-decoration {
            right: -10%;
            opacity: 0.5;
          }

          .hero-content {
            max-width: 700px;
          }

          .why-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .feature-section {
            gap: 45px;
          }
        }

        @media (max-width: 800px) {
          .hero {
            min-height: 700px;
            height: auto;
            padding: 100px 7%;
          }

          .hero-decoration {
            right: -130px;
            opacity: 0.18;
          }

          .hero h1 {
            font-size: clamp(3rem, 10vw, 5rem);
            letter-spacing: -3px;
          }

          .intro-section,
          .feature-section {
            grid-template-columns: 1fr;
            gap: 45px;
            padding: 85px 7%;
          }

          .disinfect-section .feature-content {
            order: 1;
          }

          .disinfect-section .feature-visual {
            order: 2;
          }

          .category-section,
          .product-section,
          .why-section {
            padding: 85px 6%;
          }

          .category-grid,
          .product-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .feature-visual {
            min-height: 350px;
          }
        }

        @media (max-width: 550px) {
          .hero {
            min-height: 690px;
            padding: 85px 22px;
          }

          .hero-label {
            font-size: 9px;
            letter-spacing: 2px;
          }

          .hero h1 {
            font-size: 3.1rem;
            letter-spacing: -2px;
          }

          .hero-description {
            font-size: 14px;
          }

          .hero-actions {
            align-items: stretch;
            flex-direction: column;
          }

          .hero-actions a {
            text-align: center;
          }

          .hero-highlights {
            gap: 13px;
            flex-direction: column;
            margin-top: 40px;
          }

          .hero-bottom {
            font-size: 8px;
            letter-spacing: 1px;
          }

          .hero-decoration {
            right: -220px;
          }

          .intro-section {
            padding: 75px 25px;
            gap: 25px;
          }

          .intro-left h2 {
            font-size: 2.9rem;
          }

          .category-section,
          .product-section,
          .why-section {
            padding: 75px 20px;
          }

          .section-heading {
            margin-bottom: 40px;
          }

          .section-heading h2 {
            font-size: 2.5rem;
          }

          .category-grid,
          .product-grid,
          .why-grid {
            grid-template-columns: 1fr;
          }

          .category-card {
            min-height: 330px;
          }

          .product-image {
            height: 280px;
          }

          .feature-section {
            padding: 75px 22px;
          }

          .feature-content h2 {
            font-size: 2.8rem;
          }

          .feature-visual {
            min-height: 320px;
          }

          .cta-section {
            padding: 90px 22px;
          }

          .cta-content h2 {
            font-size: 3rem;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .orb,
          .decoration-ring {
            animation: none;
          }

          .scroll-reveal {
            opacity: 1;
            transform: none;
            transition: none;
          }

          .product-card {
            transition: none;
          }
        }
      `}</style>
    </main>
  );
}

export default function Home() {
  return (
    <Provider store={store}>
      <LandingPage />
    </Provider>
  );
}
