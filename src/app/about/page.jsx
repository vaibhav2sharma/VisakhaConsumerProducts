
"use client";

import React, { useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Provider } from "react-redux";
import store from "../store/store";

const About = () => {
  useEffect(() => {
    const elements = document.querySelectorAll(".about-reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const sections = [
    {
      number: "01",
      title: "Our Vision",
      category: "OUR PURPOSE",
      description:
        "Our vision at Visakha Consumer Products is to redefine the standards of home hygiene. We aspire to be a trusted choice for customers seeking reliable household cleaning solutions. Through continuous innovation and a dedication to excellence, we aim to contribute to better everyday cleaning experiences for households.",
      icon: "✦",
    },
    {
      number: "02",
      title: "Our Collection",
      category: "WHAT WE OFFER",
      description:
        "Explore our diverse collection of household cleaning products at Visakha Consumer Products. Our range is thoughtfully curated to address different cleaning needs, with a special emphasis on machine liquids, detergents and household cleaning solutions.",
      icon: "◈",
    },
    {
      number: "03",
      title: "Quality Assurance",
      category: "OUR STANDARD",
      description:
        "At Visakha, quality is an important part of our approach. We strive to bring customers dependable products and maintain a focus on product quality, consistency and customer satisfaction throughout our collection.",
      icon: "✧",
    },
    {
      number: "04",
      title: "Our Commitment",
      category: "OUR PROMISE",
      description:
        "Our commitment extends beyond providing cleaning products. We aim to deliver positive customer experiences, maintain transparency in our processes and continuously evolve to meet the changing needs of our customers. Your satisfaction is at the heart of everything we do.",
      icon: "∞",
    },
  ];

  return (
    <Provider store={store}>
      <main className="about-page">
        <Navbar />

        {/* HERO SECTION */}
        <section className="about-hero">
          <div className="hero-orb orb-one" />
          <div className="hero-orb orb-two" />

          <div className="hero-content">
            <div className="hero-text about-reveal">
              <span className="eyebrow">
                <span className="eyebrow-dot" />
                GET TO KNOW US
              </span>

              <h1>
                About <span>Visakha.</span>
              </h1>

              <p>
                Creating better everyday cleaning experiences through
                thoughtful products, quality and a commitment to
                households.
              </p>

              <a href="#our-story" className="hero-button">
                Discover Our Story <span>↗</span>
              </a>
            </div>

            <div className="hero-image-wrap about-reveal">
              <div className="image-glow" />

              <div className="hero-image-card">
                <img
                  src="/heroz.jpg"
                  alt="Visakha Consumer Products"
                />

                <div className="image-overlay">
                  <span>VISAKHA</span>
                  <p>CONSUMER PRODUCTS</p>
                </div>
              </div>

              <div className="floating-label">
                <span className="floating-dot" />
                Everyday Care. Thoughtfully Made.
              </div>
            </div>
          </div>

          <div className="hero-bottom">
            <span>VISAKHA CONSUMER PRODUCTS</span>
            <span>OUR STORY · OUR VISION · OUR JOURNEY</span>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="intro-section" id="our-story">
          <div className="intro-content about-reveal">
            <span className="section-label">WHO WE ARE</span>

            <h2>
              More than cleaning.
              <br />
              <span>A commitment to everyday care.</span>
            </h2>

            <p>
              Welcome to Visakha Consumer Products, a brand focused on
              household cleaning and home care solutions. At Visakha,
              we believe that everyday cleaning deserves thoughtful
              products and attention to quality.
            </p>

            <p>
              With a focus on innovation, product development and
              customer satisfaction, we continue to build a collection
              that addresses the diverse cleaning needs of modern
              households.
            </p>
          </div>
        </section>

        {/* VISION / COLLECTION / QUALITY / COMMITMENT */}
        <section className="values-section">
          <div className="section-heading about-reveal">
            <span className="section-label">WHAT DEFINES US</span>

            <h2>
              The values behind
              <span> Visakha.</span>
            </h2>

            <p>
              Our approach is built around the products we create and
              the experience we want to deliver.
            </p>
          </div>

          <div className="values-grid">
            {sections.map((item, index) => (
              <article
                className="value-card about-reveal"
                key={item.number}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="card-top">
                  <span className="card-number">{item.number}</span>
                  <span className="card-icon">{item.icon}</span>
                </div>

                <span className="card-category">{item.category}</span>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <div className="card-line" />
              </article>
            ))}
          </div>
        </section>

        {/* COMPANY SECTION */}
        <section className="company-section">
          <div className="company-inner">
            <div className="company-content about-reveal">
              <span className="section-label">OUR COMPANY</span>

              <h2>
                Building a brand
                <br />
                <span>with purpose.</span>
              </h2>

              <p>
                Visakha Consumer Products is committed to developing
                products that support the everyday cleaning needs of
                households. Our collection includes detergents,
                machine liquids and a growing range of household
                cleaning and hygiene products.
              </p>

              <p>
                We believe in listening to our customers, improving
                our products and creating lasting relationships built
                on trust and satisfaction.
              </p>

              <div className="company-highlight">
                <span className="highlight-symbol">✦</span>
                <div>
                  <h4>Our approach</h4>
                  <p>
                    Quality, continuous improvement and customer
                    satisfaction.
                  </p>
                </div>
              </div>
            </div>

            <div className="company-visual about-reveal">
              <div className="visual-glow" />

              <div className="visual-box">
                <div className="visual-top">
                  <span>VCP</span>
                  <span>EST. VISAKHA</span>
                </div>

                <div className="visual-center">
                  <span className="visual-logo">V</span>
                  <h3>VISAKHA</h3>
                  <p>CONSUMER PRODUCTS</p>
                </div>

                <div className="visual-bottom">
                  <span>EVERYDAY CARE</span>
                  <span>OUR JOURNEY CONTINUES ↗</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SIGNATURE */}
        <section className="signature-section about-reveal">
          <div className="signature-card">
            <span className="section-label">A NOTE FROM OUR TEAM</span>

            <h2>
              Thank you for being
              <span> part of our journey.</span>
            </h2>

            <p>
              Every customer, every interaction and every opportunity
              to improve inspires us to keep moving forward. Thank you
              for choosing Visakha Consumer Products.
            </p>

            <div className="signature-line" />

            <div className="signature-details">
              <div>
                <h3>Vaibhav Sharma</h3>
                <span>Developer</span>
              </div>

              <div className="signature-company">
                VISAKHA
                <span>CONSUMER PRODUCTS</span>
              </div>
            </div>
          </div>
        </section>

        <Footer />

        <style jsx>{`
          .about-page {
            min-height: 100vh;
            overflow: hidden;
            background: #111b30;
            color: #f8fafc;
          }

          .about-hero {
            min-height: 640px;
            position: relative;
            display: flex;
            flex-direction: column;
            justify-content: center;
            padding: 85px 7% 35px;
            overflow: hidden;
            background:
              radial-gradient(
                ellipse at 75% 40%,
                rgba(91, 65, 190, 0.2),
                transparent 45%
              ),
              linear-gradient(135deg, #111a30, #141c35 55%, #102a3a);
          }

          .hero-orb {
            position: absolute;
            border-radius: 50%;
            filter: blur(85px);
            pointer-events: none;
            animation: float 8s ease-in-out infinite alternate;
          }

          .orb-one {
            width: 280px;
            height: 280px;
            background: rgba(124, 58, 237, 0.18);
            top: 5%;
            left: -100px;
          }

          .orb-two {
            width: 250px;
            height: 250px;
            background: rgba(6, 182, 212, 0.13);
            bottom: 0;
            right: 5%;
            animation-delay: 2s;
          }

          .hero-content {
            position: relative;
            z-index: 2;
            display: grid;
            grid-template-columns: 1fr 0.9fr;
            align-items: center;
            gap: 65px;
            max-width: 1250px;
            width: 100%;
            margin: 0 auto;
          }

          .hero-text {
            animation: fadeUp 0.9s ease both;
          }

          .eyebrow,
          .section-label {
            display: inline-flex;
            align-items: center;
            gap: 10px;
            color: #22d3ee;
            font-size: 11px;
            font-weight: 800;
            letter-spacing: 3px;
          }

          .eyebrow-dot,
          .floating-dot {
            width: 7px;
            height: 7px;
            border-radius: 50%;
            background: #22d3ee;
            box-shadow: 0 0 12px #22d3ee;
          }

          .hero-text h1 {
            margin: 25px 0;
            color: white;
            font-size: clamp(48px, 7vw, 82px);
            font-weight: 900;
            letter-spacing: -4px;
            line-height: 1.08;
          }

          .hero-text h1 span,
          .intro-content h2 span,
          .section-heading h2 span,
          .company-content h2 span,
          .signature-card h2 span {
            color: transparent;
            background: linear-gradient(90deg, #a78bfa, #22d3ee);
            background-clip: text;
            -webkit-background-clip: text;
          }

          .hero-text > p {
            max-width: 510px;
            color: #aab6ca;
            font-size: 16px;
            line-height: 1.9;
          }

          .hero-button {
            display: inline-flex;
            align-items: center;
            gap: 25px;
            margin-top: 28px;
            padding: 15px 22px;
            border: 1px solid rgba(34, 211, 238, 0.4);
            border-radius: 8px;
            color: white;
            text-decoration: none;
            font-size: 13px;
            font-weight: 700;
            transition: 0.35s ease;
          }

          .hero-button span {
            color: #22d3ee;
            transition: transform 0.3s ease;
          }

          .hero-button:hover {
            background: rgba(34, 211, 238, 0.1);
            border-color: #22d3ee;
            transform: translateY(-4px);
          }

          .hero-button:hover span {
            transform: translate(4px, -4px);
          }

          .hero-image-wrap {
            position: relative;
            animation: fadeUp 1s 0.2s ease both;
          }

          .image-glow,
          .visual-glow {
            position: absolute;
            inset: 10%;
            background: linear-gradient(135deg, #8b5cf6, #06b6d4);
            filter: blur(65px);
            opacity: 0.25;
          }

          .hero-image-card {
            position: relative;
            height: 390px;
            overflow: hidden;
            border-radius: 24px;
            border: 1px solid rgba(167, 139, 250, 0.4);
            background: #1e293b;
            box-shadow: 0 30px 80px rgba(0, 0, 0, 0.35);
            transition: transform 0.5s ease;
          }

          .hero-image-card:hover {
            transform: translateY(-8px) rotate(1deg);
          }

          .hero-image-card img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: transform 0.7s ease;
          }

          .hero-image-card:hover img {
            transform: scale(1.06);
          }

          .image-overlay {
            position: absolute;
            inset: auto 0 0;
            padding: 35px 25px 22px;
            background: linear-gradient(transparent, rgba(7, 15, 31, 0.95));
          }

          .image-overlay span {
            font-size: 26px;
            font-weight: 900;
            letter-spacing: 4px;
          }

          .image-overlay p {
            margin: 5px 0 0;
            color: #22d3ee;
            font-size: 10px;
            letter-spacing: 4px;
          }

          .floating-label {
            position: absolute;
            right: -20px;
            bottom: -20px;
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 15px 19px;
            border: 1px solid rgba(255, 255, 255, 0.12);
            border-radius: 10px;
            background: #202d43;
            color: #dce7f6;
            font-size: 11px;
            box-shadow: 0 15px 35px rgba(0, 0, 0, 0.3);
          }

          .hero-bottom {
            position: relative;
            z-index: 2;
            display: flex;
            justify-content: space-between;
            gap: 20px;
            max-width: 1250px;
            width: 100%;
            margin: 75px auto 0;
            padding-top: 20px;
            border-top: 1px solid rgba(255, 255, 255, 0.1);
            color: #718096;
            font-size: 9px;
            font-weight: 700;
            letter-spacing: 2px;
          }

          .intro-section {
            padding: 105px 7%;
            background: #172338;
          }

          .intro-content {
            max-width: 850px;
            margin: auto;
          }

          .intro-content h2,
          .section-heading h2,
          .company-content h2,
          .signature-card h2 {
            margin: 20px 0;
            color: white;
            font-size: clamp(32px, 4.5vw, 48px);
            line-height: 1.25;
            font-weight: 850;
            letter-spacing: -1.8px;
          }

          .intro-content p,
          .company-content > p {
            color: #9caec3;
            font-size: 15px;
            line-height: 2;
            margin-top: 18px;
          }

          .values-section {
            padding: 100px 6%;
            background:
              radial-gradient(
                circle at 50% 0%,
                rgba(99, 102, 241, 0.12),
                transparent 45%
              ),
              #111b30;
          }

          .section-heading {
            text-align: center;
            max-width: 700px;
            margin: 0 auto 55px;
          }

          .section-heading p {
            color: #9caec3;
            font-size: 14px;
            line-height: 1.8;
          }

          .values-grid {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 25px;
            max-width: 1200px;
            margin: auto;
          }

          .value-card {
            position: relative;
            padding: 32px;
            overflow: hidden;
            border-radius: 18px;
            border: 1px solid rgba(148, 163, 184, 0.15);
            background: linear-gradient(
              145deg,
              rgba(34, 48, 70, 0.95),
              rgba(24, 36, 56, 0.95)
            );
            transition:
              transform 0.4s ease,
              border-color 0.4s ease,
              box-shadow 0.4s ease;
          }

          .value-card:hover {
            transform: translateY(-8px);
            border-color: rgba(34, 211, 238, 0.5);
            box-shadow: 0 20px 45px rgba(0, 0, 0, 0.2);
          }

          .card-top {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 35px;
          }

          .card-number {
            color: #718096;
            font-size: 14px;
            font-weight: 800;
          }

          .card-icon {
            display: grid;
            place-items: center;
            width: 45px;
            height: 45px;
            border-radius: 12px;
            background: rgba(34, 211, 238, 0.1);
            color: #22d3ee;
            font-size: 24px;
          }

          .card-category {
            color: #22d3ee;
            font-size: 10px;
            font-weight: 800;
            letter-spacing: 3px;
          }

          .value-card h3 {
            margin: 13px 0;
            color: #f8fafc;
            font-size: 24px;
            font-weight: 800;
          }

          .value-card p {
            min-height: 115px;
            color: #9caec3;
            font-size: 13px;
            line-height: 1.9;
          }

          .card-line {
            width: 45px;
            height: 3px;
            margin-top: 25px;
            border-radius: 5px;
            background: linear-gradient(90deg, #8b5cf6, #22d3ee);
            transition: width 0.4s ease;
          }

          .value-card:hover .card-line {
            width: 100%;
          }

          .company-section {
            padding: 100px 7%;
            background: #172338;
          }

          .company-inner {
            display: grid;
            grid-template-columns: 1fr 0.85fr;
            align-items: center;
            gap: 70px;
            max-width: 1200px;
            margin: auto;
          }

          .company-highlight {
            display: flex;
            gap: 17px;
            align-items: center;
            margin-top: 30px;
            padding: 20px;
            border-radius: 12px;
            border: 1px solid rgba(34, 211, 238, 0.2);
            background: rgba(34, 211, 238, 0.045);
          }

          .highlight-symbol {
            color: #22d3ee;
            font-size: 28px;
          }

          .company-highlight h4 {
            color: white;
            font-size: 15px;
            margin: 0 0 5px;
          }

          .company-highlight p {
            color: #9caec3;
            font-size: 12px;
            margin: 0;
          }

          .company-visual {
            position: relative;
            padding: 20px;
          }

          .visual-box {
            position: relative;
            min-height: 360px;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            padding: 25px;
            border: 1px solid rgba(167, 139, 250, 0.4);
            border-radius: 20px;
            background: linear-gradient(145deg, #202d45, #101b30);
            box-shadow: 0 25px 60px rgba(0, 0, 0, 0.25);
            transition: transform 0.4s ease;
          }

          .visual-box:hover {
            transform: rotate(-2deg) translateY(-5px);
          }

          .visual-top,
          .visual-bottom {
            display: flex;
            justify-content: space-between;
            gap: 10px;
            color: #8495ad;
            font-size: 9px;
            font-weight: 800;
            letter-spacing: 2px;
          }

          .visual-center {
            text-align: center;
          }

          .visual-logo {
            display: grid;
            place-items: center;
            width: 100px;
            height: 100px;
            margin: 0 auto 20px;
            border-radius: 30px;
            background: linear-gradient(135deg, #8b5cf6, #06b6d4);
            color: white;
            font-size: 60px;
            font-weight: 900;
            box-shadow: 0 15px 45px rgba(6, 182, 212, 0.2);
          }

          .visual-center h3 {
            color: white;
            font-size: 30px;
            font-weight: 900;
            letter-spacing: 5px;
          }

          .visual-center p {
            color: #22d3ee;
            font-size: 10px;
            letter-spacing: 4px;
          }

          .signature-section {
            padding: 90px 7%;
            background: #111b30;
          }

          .signature-card {
            max-width: 1000px;
            margin: auto;
            padding: 55px;
            border: 1px solid rgba(167, 139, 250, 0.25);
            border-radius: 22px;
            background:
              radial-gradient(
                circle at 100% 0%,
                rgba(124, 58, 237, 0.15),
                transparent 40%
              ),
              #202d43;
            box-shadow: 0 25px 65px rgba(0, 0, 0, 0.2);
          }

          .signature-card > p {
            max-width: 750px;
            color: #aab6ca;
            font-size: 14px;
            line-height: 2;
          }

          .signature-line {
            width: 100%;
            height: 1px;
            margin: 35px 0 25px;
            background: rgba(255, 255, 255, 0.12);
          }

          .signature-details {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 20px;
          }

          .signature-details h3 {
            color: white;
            font-size: 18px;
            margin: 0 0 5px;
          }

          .signature-details span {
            color: #8b9ab0;
            font-size: 12px;
          }

          .signature-company {
            color: #22d3ee;
            font-size: 18px;
            font-weight: 900;
            letter-spacing: 3px;
            text-align: right;
          }

          .signature-company span {
            display: block;
            margin-top: 5px;
            letter-spacing: 2px;
            font-size: 9px;
          }

          .about-reveal {
            opacity: 0;
            transform: translateY(30px);
            transition:
              opacity 0.8s ease,
              transform 0.8s ease;
          }

          .about-reveal.visible {
            opacity: 1;
            transform: translateY(0);
          }

          @keyframes fadeUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes float {
            from {
              transform: translate(0, 0);
            }
            to {
              transform: translate(35px, -30px);
            }
          }

          @media (max-width: 850px) {
            .hero-content,
            .company-inner {
              grid-template-columns: 1fr;
              gap: 45px;
            }

            .about-hero {
              padding-top: 70px;
            }

            .hero-image-card {
              height: 350px;
            }

            .company-visual {
              max-width: 550px;
              width: 100%;
              margin: auto;
            }
          }

          @media (max-width: 600px) {
            .about-hero {
              padding: 65px 22px 30px;
            }

            .hero-text h1 {
              font-size: 48px;
              letter-spacing: -2px;
            }

            .hero-text > p {
              font-size: 14px;
            }

            .hero-image-card {
              height: 280px;
            }

            .floating-label {
              right: -5px;
              font-size: 9px;
            }

            .hero-bottom {
              flex-direction: column;
              margin-top: 55px;
              font-size: 8px;
            }

            .intro-section,
            .values-section,
            .company-section,
            .signature-section {
              padding: 65px 22px;
            }

            .values-grid {
              grid-template-columns: 1fr;
            }

            .value-card {
              padding: 25px;
            }

            .value-card p {
              min-height: auto;
            }

            .signature-card {
              padding: 30px 22px;
            }

            .signature-details {
              align-items: flex-start;
              flex-direction: column;
            }

            .signature-company {
              text-align: left;
            }

            .visual-box {
              min-height: 300px;
              padding: 18px;
            }

            .visual-center h3 {
              font-size: 24px;
            }
          }

          @media (prefers-reduced-motion: reduce) {
            .about-page *,
            .about-page *::before,
            .about-page *::after {
              animation-duration: 0.01ms !important;
              animation-iteration-count: 1 !important;
              transition-duration: 0.01ms !important;
            }

            .about-reveal {
              opacity: 1;
              transform: none;
            }
          }
        `}</style>
      </main>
    </Provider>
  );
};

export default About;
