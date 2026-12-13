import React from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";

export default function Products() {
  return (
    <section className="products-page">
      <div className="products-page-grid" aria-hidden="true" />
      <div
        className="products-page-orb products-page-orb-one"
        aria-hidden="true"
      />
      <div
        className="products-page-orb products-page-orb-two"
        aria-hidden="true"
      />
      <div
        className="products-page-orb products-page-orb-three"
        aria-hidden="true"
      />
      <div className="products-page-inner">
        <header className="products-hero">
          <div className="products-hero-copy">
            <p className="business-eyebrow">CODEPRO LK / PRODUCT STUDIO</p>
            <h1>
              Thoughtful products. <span>Real-world impact.</span>
            </h1>
          </div>
          <div className="products-hero-detail">
            <p>
              We turn practical ideas into focused digital products helping
              people bring guests together and giving businesses a clearer view
              of their finances.
            </p>
          </div>
        </header>

        <div className="products-grid">
          {products.map((product) => (
            <ProductCard key={product.name} product={product} />
          ))}
        </div>

        <footer className="products-contact">
          <div>
            <p className="business-eyebrow">HAVE AN IDEA?</p>
            <h2>Let’s build something useful.</h2>
          </div>
          <Link to="/contact">
            Talk to our team <span aria-hidden="true">→</span>
          </Link>
        </footer>
      </div>
    </section>
  );
}
