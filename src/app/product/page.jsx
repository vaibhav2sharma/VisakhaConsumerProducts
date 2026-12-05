
"use client";

import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductComponentShow from "../components/productcomponentshow";
import ProductComponentShowAgro from "../components/productcomponentshowagro";
import { Provider } from "react-redux";
import store from "../store/store";

const Products = () => {
  return (
    <Provider store={store}>
      <main className="products-page">
        <Navbar />

        <section className="products-hero">
          <div className="hero-glow hero-glow-one" />
          <div className="hero-glow hero-glow-two" />

          <div className="hero-content">
            <span className="hero-tag">VISAKHA CONSUMER PRODUCTS</span>
            <h1>
              Explore Our <span>Products.</span>
            </h1>
            <p>
              Discover our range of cleaning solutions and agro products,
              thoughtfully brought together for everyday needs.
            </p>
            <a href="#catalog" className="explore-button">
              Explore Collection <span>↓</span>
            </a>
          </div>
        </section>

        <div id="catalog" className="catalog-content">
          <ProductComponentShow />
          <ProductComponentShowAgro />
        </div>

        <Footer />

        <style jsx>{`
          .products-page {
            min-height: 100vh;
            overflow: hidden;
            background: #070b19;
            color: white;
            font-family: inherit;
          }

          .products-hero {
            min-height: 440px;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 75px 24px;
            position: relative;
            isolation: isolate;
            overflow: hidden;
            text-align: center;
            background:
              radial-gradient(
                ellipse at 50% 0%,
                rgba(92, 62, 190, 0.22),
                transparent 60%
              ),
              #070b19;
          }

          .hero-glow {
            position: absolute;
            width: 350px;
            height: 350px;
            border-radius: 50%;
            filter: blur(110px);
            opacity: 0.25;
            z-index: -1;
            pointer-events: none;
            animation: floatGlow 8s ease-in-out infinite alternate;
          }

          .hero-glow-one {
            background: #7044ed;
            top: -180px;
            left: -100px;
          }

          .hero-glow-two {
            background: #0891b2;
            right: -120px;
            bottom: -200px;
            animation-delay: 2s;
          }

          .hero-content {
            max-width: 760px;
            animation: fadeUp 0.9s ease both;
          }

          .hero-tag {
            display: inline-block;
            color: #a78bfa;
            font-size: 12px;
            font-weight: 700;
            letter-spacing: 4px;
            margin-bottom: 22px;
          }

          .hero-content h1 {
            margin: 0;
            font-size: clamp(42px, 7vw, 76px);
            line-height: 1.08;
            font-weight: 800;
            letter-spacing: -3px;
          }

          .hero-content h1 span {
            color: transparent;
            background: linear-gradient(90deg, #a78bfa, #22d3ee);
            background-clip: text;
            -webkit-background-clip: text;
          }

          .hero-content p {
            max-width: 600px;
            margin: 22px auto 30px;
            color: #a5adc2;
            font-size: 16px;
            line-height: 1.8;
          }

          .explore-button {
            display: inline-flex;
            align-items: center;
            gap: 20px;
            padding: 14px 24px;
            border-radius: 10px;
            color: white;
            text-decoration: none;
            font-size: 13px;
            font-weight: 700;
            background: linear-gradient(100deg, #7044ed, #0891b2);
            transition: transform 0.3s ease, box-shadow 0.3s ease;
          }

          .explore-button:hover {
            transform: translateY(-4px);
            box-shadow: 0 12px 35px rgba(59, 130, 246, 0.25);
          }

          .explore-button span {
            font-size: 19px;
          }

          .catalog-content {
            position: relative;
            padding-bottom: 60px;
            background:
              radial-gradient(
                ellipse at 10% 30%,
                rgba(112, 68, 237, 0.07),
                transparent 45%
              ),
              #070b19;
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

          @keyframes floatGlow {
            from {
              transform: translate(0, 0) scale(1);
            }
            to {
              transform: translate(35px, -25px) scale(1.15);
            }
          }

          @media (max-width: 600px) {
            .products-hero {
              min-height: 390px;
              padding: 65px 20px;
            }

            .hero-content h1 {
              letter-spacing: -2px;
            }

            .hero-content p {
              font-size: 14px;
            }
          }

          @media (prefers-reduced-motion: reduce) {
            .products-page *,
            .products-page *::before,
            .products-page *::after {
              animation-duration: 0.01ms !important;
              animation-iteration-count: 1 !important;
              transition-duration: 0.01ms !important;
            }
          }
        `}</style>
      </main>
    </Provider>
  );
};

export default Products;
