
"use client";

import React from "react";
import Link from "next/link";

const Productcard = ({
  image,
  name,
  p,
  price,
  discountedprice,
  slug,
  index = 0,
  category = "VISAKHA COLLECTION",
}) => {
  const handleMouseMove = (event) => {
    if (window.matchMedia("(hover: none)").matches) return;

    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const rotateY = ((x / rect.width) - 0.5) * 9;
    const rotateX = (0.5 - y / rect.height) * 9;

    card.style.transform = `
      perspective(1100px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      translateY(-8px)
    `;
  };

  const handleMouseLeave = (event) => {
    event.currentTarget.style.transform =
      "perspective(1100px) rotateX(0deg) rotateY(0deg) translateY(0px)";
  };

  const productLink = slug ? `/product/${slug}` : "/product";

  return (
    <article
      className="product-card"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Product image */}
      <div className="image-frame">
        <div className="product-number">
          {String(index + 1).padStart(2, "0")}
        </div>

        {image ? (
          <img
            src={image}
            alt={name || "Visakha product"}
            className="product-image"
            loading="lazy"
          />
        ) : (
          <div className="image-placeholder">
            <span>VISAKHA</span>
          </div>
        )}

        <div className="image-caption">VISAKHA COLLECTION</div>
      </div>

      {/* Product information */}
      <div className="product-info">
        <span className="product-category">{category}</span>

        <h2 className="product-name">{name}</h2>

        <p className="product-description">{p}</p>

        <div className="product-bottom">
          <div className="price-container">
            <span className="current-price">
              ₹{discountedprice ?? price}
            </span>

            {price &&
              discountedprice &&
              Number(price) !== Number(discountedprice) && (
                <span className="old-price">₹{price}</span>
              )}
          </div>

          <Link href={productLink} className="discover-link">
            Discover <span>↗</span>
          </Link>
        </div>
      </div>

      <style jsx>{`
        .product-card {
          position: relative;
          height: 100%;
          min-width: 0;
          display: flex;
          flex-direction: column;
          padding: 7px;
          overflow: hidden;
          border-radius: 25px;
          background: #1e2a3d;
          border: 1px solid rgba(148, 163, 184, 0.2);
          transform-style: preserve-3d;
          transition:
            transform 0.2s ease,
            border-color 0.35s ease,
            box-shadow 0.35s ease;
          will-change: transform;
        }

        .product-card:hover {
          border-color: rgba(139, 92, 246, 0.85);
          box-shadow:
            0 0 0 1px rgba(139, 92, 246, 0.12),
            0 20px 55px rgba(91, 64, 190, 0.18);
        }

        .image-frame {
          position: relative;
          height: 290px;
          min-height: 220px;
          overflow: hidden;
          border-radius: 19px;
          background: #0d1729;
          padding: 12px;
          box-sizing: border-box;
        }

        .product-image {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: contain;
          border-radius: 3px;
          transition: transform 0.65s cubic-bezier(0.2, 0.7, 0.2, 1);
        }

        .product-card:hover .product-image {
          transform: scale(1.055);
        }

        .product-number {
          position: absolute;
          z-index: 2;
          top: 12px;
          left: 12px;
          min-width: 42px;
          height: 37px;
          padding: 0 10px;
          display: grid;
          place-items: center;
          border-radius: 0 0 10px 0;
          background: rgba(8, 15, 29, 0.88);
          color: #f8fafc;
          font-size: 13px;
          font-weight: 700;
        }

        .image-caption {
          position: absolute;
          right: 12px;
          bottom: 12px;
          padding: 6px 10px;
          border-radius: 5px;
          background: rgba(8, 15, 29, 0.8);
          color: #cbd5e1;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 2px;
        }

        .image-placeholder {
          height: 100%;
          display: grid;
          place-items: center;
          color: #22d3ee;
          font-size: 28px;
          font-weight: 800;
          letter-spacing: 5px;
        }

        .product-info {
          flex: 1;
          display: flex;
          flex-direction: column;
          padding: 27px 12px 12px;
        }

        .product-category {
          color: #22d3ee;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 3px;
          text-transform: uppercase;
          margin-bottom: 18px;
        }

        .product-name {
          color: #f8fafc;
          font-size: 23px;
          font-weight: 800;
          line-height: 1.35;
          margin: 0 0 17px;
          letter-spacing: -0.5px;
        }

        .product-description {
          color: #a1aec1;
          font-size: 14px;
          line-height: 1.9;
          margin: 0 0 28px;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .product-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-top: auto;
          padding-top: 22px;
          border-top: 1px solid rgba(255, 255, 255, 0.09);
        }

        .price-container {
          display: flex;
          flex-direction: column;
          gap: 3px;
        }

        .current-price {
          color: #22d3ee;
          font-size: 27px;
          font-weight: 900;
          letter-spacing: -1px;
        }

        .old-price {
          color: #8290a5;
          font-size: 12px;
          text-decoration: line-through;
        }

        .discover-link {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          color: #f1f5f9;
          text-decoration: none;
          font-size: 15px;
          font-weight: 600;
          white-space: nowrap;
          transition: color 0.3s ease;
        }

        .discover-link span {
          transition: transform 0.3s ease;
        }

        .discover-link:hover {
          color: #22d3ee;
        }

        .discover-link:hover span {
          transform: translate(3px, -3px);
        }

        @media (max-width: 600px) {
          .image-frame {
            height: 260px;
          }

          .product-info {
            padding: 22px 10px 12px;
          }

          .product-name {
            font-size: 21px;
          }

          .product-description {
            font-size: 13px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .product-card,
          .product-image,
          .discover-link,
          .discover-link span {
            transition: none !important;
          }
        }
      `}</style>
    </article>
  );
};

export default Productcard;
