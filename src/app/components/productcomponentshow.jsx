
"use client";

import React from "react";
import Productcard from "./Productcard";

const visakhaProducts = [
  // FABRIC CARE — DETERGENT POWDERS
  {
    image: "/visakha detergent powder new.jpg",
    name: "Visakha Detergent Powder",
    category: "FABRIC CARE",
    description:
      "Your everyday laundry cleaning companion from Visakha Consumer Products.",
  },
  {
    image: "/visakha infinite new.jpg",
    name: "Visakha Infinite Detergent Powder",
    category: "PREMIUM FABRIC CARE",
    description:
      "A premium laundry cleaning experience for your everyday washing routine.",
  },
  {
    image: "/visakha innovate lemon wash.jpg",
    name: "Visakha Innovate Lemon Wash",
    category: "LEMON FRESHNESS",
    description:
      "A lemon-inspired laundry product for your everyday washing needs.",
  },
  {
    image: "/nobgdetergent.png",
    name: "Visakha Detergent Powder",
    category: "LAUNDRY CARE",
    description:
      "Discover the Visakha detergent powder collection.",
  },
  {
    image: "/vis-detergent powder advance formula.png",
    name: "Visakha Advance Formula",
    category: "ADVANCED FABRIC CARE",
    description:
      "Explore the Visakha Advance Formula detergent powder range.",
  },
  {
    image: "/vis-detergent powder front load.png",
    name: "Visakha Front Load Detergent",
    category: "MACHINE WASH",
    description:
      "A detergent powder from the Visakha front load collection.",
  },
  {
    image: "/vis-detergent powder top load.png",
    name: "Visakha Top Load Detergent",
    category: "MACHINE WASH",
    description:
      "A detergent powder from the Visakha top load collection.",
  },
  {
    image: "/vcp catlogue-25nov2026 innovate.png",
    name: "Visakha Innovate",
    category: "FABRIC CARE",
    description:
      "Discover another product from the Visakha Innovate collection.",
  },
  {
    image: "/vcp catlogue-25nov2026 innovate grade 2.png",
    name: "Visakha Innovate Grade 2",
    category: "FABRIC CARE",
    description:
      "Explore the Visakha Innovate Grade 2 product.",
  },

  // LIQUID DETERGENTS
  {
    image: "/vis-liqued detergent enzime.png",
    name: "Visakha Liquid Detergent Enzyme",
    category: "LIQUID LAUNDRY CARE",
    description:
      "A liquid detergent product from the Visakha enzyme range.",
  },
  {
    image: "/vis-liqued detergent front load.png",
    name: "Visakha Liquid Detergent Front Load",
    category: "MACHINE WASH",
    description:
      "Visakha liquid detergent designed for front load washing machines.",
  },

  // FIRST CLEAN RANGE
  {
    image: "/vcp catlogue-25nov2026 firt cle an black.png",
    name: "Visakha First Clean Black",
    category: "FABRIC CARE",
    description:
      "Explore the Visakha First Clean Black product.",
  },
  {
    image: "/vcp catlogue-25nov2026 firt cle an white.png",
    name: "Visakha First Clean White",
    category: "FABRIC CARE",
    description:
      "Explore the Visakha First Clean White product.",
  },
  {
    image: "/vcp catlogue-25nov2026 firt cle an white wuth fragrance.png",
    name: "Visakha First Clean White With Fragrance",
    category: "FABRIC CARE",
    description:
      "Explore the Visakha First Clean White product with fragrance.",
  },

  // HOUSEHOLD CLEANING
  {
    image: "/vfc.jpg",
    name: "Visakha Floor Cleaner",
    category: "FLOOR CARE",
    description:
      "A household floor cleaning solution from Visakha Consumer Products.",
  },
  {
    image: "/vls.jpg",
    name: "Visakha Liquid Soap",
    category: "LIQUID SOAP",
    description:
      "Discover the Visakha liquid soap range.",
  },
  {
    image: "/vcp catlogue-25nov2026 luoomora floor cleaner.png",
    name: "Visakha Luoomora Floor Cleaner",
    category: "FLOOR CARE",
    description:
      "Explore another floor cleaning product from Visakha.",
  },
  {
    image: "/vcp looumin toilet cleaner.png",
    name: "Visakha Looumin Toilet Cleaner",
    category: "BATHROOM CARE",
    description:
      "A toilet cleaning product from the Visakha household cleaning range.",
  },
  {
    image: "/vcp catlogue-25nov2026 greasy blast.png",
    name: "Visakha Greasy Blast",
    category: "KITCHEN CARE",
    description:
      "Explore the Visakha Greasy Blast cleaning product.",
  },

  // HAND WASH
  {
    image: "/vcp catlogue-25nov2026 lemon hand wash.png",
    name: "Visakha Lemon Hand Wash",
    category: "HAND WASH",
    description:
      "A lemon-inspired hand wash from the Visakha collection.",
  },
  {
    image: "/vcp catlogue-25nov2026 rose hand wash.png",
    name: "Visakha Rose Hand Wash",
    category: "HAND WASH",
    description:
      "A rose-inspired hand wash from the Visakha collection.",
  },
];

const ProductComponentShow = () => {
  return (
    <section className="catalog-section">
      <div className="section-heading">
        <span className="section-tag">
          VISAKHA CONSUMER PRODUCTS
        </span>

        <h2>
          Our Cleaning <span>Collection.</span>
        </h2>

        <p>
          From advanced laundry care to household cleaning and hygiene,
          discover the Visakha range of everyday cleaning solutions.
        </p>
      </div>

      <div className="product-grid">
        {visakhaProducts.map((product, index) => (
          <div
            className="catalog-item"
            key={product.image}
            style={{ animationDelay: `${index * 90}ms` }}
          >
            <Productcard
              index={index}
              image={product.image}
              name={product.name}
              category={product.category}
              p={product.description}
              price=""
              discountedprice=""
            />
          </div>
        ))}
      </div>

      <style jsx>{`
        .catalog-section {
          position: relative;
          padding: 75px 5% 90px;
          overflow: hidden;
          background:
            radial-gradient(
              circle at 10% 20%,
              rgba(99, 102, 241, 0.08),
              transparent 35%
            ),
            radial-gradient(
              circle at 90% 70%,
              rgba(6, 182, 212, 0.06),
              transparent 35%
            );
        }

        .section-heading {
          max-width: 750px;
          margin: 0 auto 60px;
          text-align: center;
          animation: fadeUp 0.8s ease both;
        }

        .section-tag {
          color: #22d3ee;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 4px;
        }

        .section-heading h2 {
          color: #fff;
          font-size: clamp(35px, 5vw, 56px);
          font-weight: 800;
          letter-spacing: -2px;
          margin: 16px 0;
        }

        .section-heading h2 span {
          background: linear-gradient(90deg, #a78bfa, #22d3ee);
          color: transparent;
          background-clip: text;
          -webkit-background-clip: text;
        }

        .section-heading p {
          color: #9ca8c0;
          font-size: 15px;
          line-height: 1.9;
        }

        .product-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          align-items: stretch;
          gap: 28px;
          max-width: 1400px;
          margin: 0 auto;
          perspective: 1200px;
        }

        .catalog-item {
          min-width: 0;
          display: flex;
          animation: fadeUp 0.75s ease both;
          opacity: 0;
          animation-fill-mode: forwards;
        }

        .catalog-item > :global(*) {
          width: 100%;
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

        @media (max-width: 1000px) {
          .product-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 600px) {
          .catalog-section {
            padding: 50px 18px 65px;
          }

          .product-grid {
            grid-template-columns: 1fr;
            gap: 24px;
          }

          .section-heading {
            margin-bottom: 38px;
          }

          .section-heading p {
            font-size: 13px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .catalog-item,
          .section-heading {
            animation: none;
            opacity: 1;
          }
        }
      `}</style>
    </section>
  );
};

export default ProductComponentShow;
