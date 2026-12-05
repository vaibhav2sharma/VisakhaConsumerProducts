
"use client";

import React from "react";
import Productcard from "./Productcard";

const agroProducts = [
  {
    image: "/vamrap.jpg",
    name: "Visakha Amra Pickle",
    price: "340",
    discountedprice: "240",
  },
  {
    image: "/vap.jpg",
    name: "Visakha Amla Pickle",
    price: "1249",
    discountedprice: "900",
  },
  {
    image: "/vgarlic.jpg",
    name: "Visakha Garlic Pickle",
    price: "1249",
    discountedprice: "800",
  },
  {
    image: "/vgp.jpg",
    name: "Visakha Ginger Pickle",
    price: "949",
    discountedprice: "600",
  },
  {
    image: "/vkp.jpg",
    name: "Visakha Kathal Pickle",
    price: "1249",
    discountedprice: "850",
  },
  {
    image: "/vlp.jpg",
    name: "Visakha Lemon Pickle",
    price: "1249",
    discountedprice: "850",
  },
  {
    image: "/vmp.jpg",
    name: "Visakha Mango Pickle",
    price: "1249",
    discountedprice: "850",
  },
];

const description =
  "Visakha Consumer Products brings you pickles inspired by traditional recipes. Prepared with carefully selected ingredients, our range brings authentic flavours to your meals.";

const ProductComponentShowAgro = () => {
  const handleMouseMove = (event) => {
    if (window.matchMedia("(hover: none)").matches) return;

    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const rotateY = ((x / rect.width) - 0.5) * 10;
    const rotateX = (0.5 - y / rect.height) * 10;

    card.style.transform = `
      perspective(1000px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      translateY(-7px)
      scale(1.02)
    `;
  };

  const handleMouseLeave = (event) => {
    event.currentTarget.style.transform =
      "perspective(1000px) rotateX(0) rotateY(0) translateY(0) scale(1)";
  };

  return (
    <section className="agro-section">
      <div className="section-heading">
        <span className="section-tag">A TASTE OF TRADITION</span>
        <h2>
          Agro <span>Products.</span>
        </h2>
        <p>
          Discover our pickle collection, bringing traditional flavours
          together for your everyday meals.
        </p>
      </div>

      <div className="agro-grid">
        {agroProducts.map((product, index) => (
          <div
            className="agro-card"
            key={product.name}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ animationDelay: `${index * 90}ms` }}
          >
            <Productcard
              image={product.image}
              name={product.name}
              p={description}
              price={product.price}
              discountedprice={product.discountedprice}
            />
          </div>
        ))}
      </div>

      <style jsx>{`
        .agro-section {
          position: relative;
          padding: 70px 5% 90px;
          background:
            radial-gradient(
              ellipse at 90% 40%,
              rgba(8, 145, 178, 0.07),
              transparent 45%
            ),
            transparent;
        }

        .section-heading {
          max-width: 700px;
          margin: 0 auto 55px;
          text-align: center;
          animation: fadeUp 0.8s ease both;
        }

        .section-tag {
          color: #22d3ee;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 4px;
        }

        .section-heading h2 {
          color: white;
          font-size: clamp(34px, 5vw, 55px);
          font-weight: 800;
          letter-spacing: -2px;
          margin: 15px 0;
        }

        .section-heading h2 span {
          color: transparent;
          background: linear-gradient(90deg, #22d3ee, #a78bfa);
          background-clip: text;
          -webkit-background-clip: text;
        }

        .section-heading p {
          color: #9ca8c0;
          font-size: 15px;
          line-height: 1.8;
        }

        .agro-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 28px;
          max-width: 1250px;
          margin: 0 auto;
          perspective: 1200px;
        }

        .agro-card {
          min-width: 0;
          overflow: hidden;
          border-radius: 20px;
          border: 1px solid rgba(255, 255, 255, 0.09);
          background: rgba(18, 25, 48, 0.8);
          box-shadow: 0 15px 45px rgba(0, 0, 0, 0.2);
          transform-style: preserve-3d;
          transition:
            transform 0.2s ease,
            border-color 0.3s ease,
            box-shadow 0.3s ease;
          animation: fadeUp 0.7s ease both;
          animation-fill-mode: both;
        }

        .agro-card:hover {
          border-color: rgba(34, 211, 238, 0.5);
          box-shadow: 0 22px 55px rgba(8, 145, 178, 0.17);
        }

        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(25px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 950px) {
          .agro-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 600px) {
          .agro-section {
            padding: 50px 18px 60px;
          }

          .agro-grid {
            grid-template-columns: 1fr;
            gap: 22px;
          }

          .section-heading {
            margin-bottom: 35px;
          }

          .section-heading p {
            font-size: 13px;
          }

          .agro-card {
            transform: none !important;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .agro-section *,
          .agro-section *::before,
          .agro-section *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </section>
  );
};

export default ProductComponentShowAgro;
