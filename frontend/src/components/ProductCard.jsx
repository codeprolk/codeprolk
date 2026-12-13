import React from 'react';

function ProductPreview({ product }) {
  return (
    <div className={`product-preview product-preview-${product.accent}`}>
      <div className="product-preview-topbar">
        <span className="product-preview-brand">
          <img src={product.logo} alt={`${product.name} logo`} />
          <span>{product.name}</span>
        </span>
      </div>

      <div className="product-preview-window">
        <div className="product-preview-copy">
          <p>{product.preview.label}</p>
          <h3>{product.preview.title}</h3>
          <span>{product.preview.detail}</span>
        </div>

        <div className="product-preview-panel">
          <div className="product-preview-panel-heading">
            <span className="product-preview-indicator" aria-hidden="true" />
            <span>{product.preview.panelTitle}</span>
            <span className="product-preview-panel-label">OVERVIEW</span>
          </div>

          <div className="product-preview-rows">
            {product.preview.rows.map((row, index) => (
              <div className="product-preview-row" key={row}>
                <span className="product-preview-row-icon" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span>{row}</span>
                <span aria-hidden="true">↗</span>
              </div>
            ))}
          </div>
        </div>

        <p className="product-preview-caption">Illustrative product preview</p>
      </div>
    </div>
  );
}

export default function ProductCard({ product }) {
  return (
    <article className={`product-card product-card-${product.accent}`}>
      <ProductPreview product={product} />

      <div className="product-card-content">
        <p className="product-card-category">{product.category}</p>
        <h2>{product.name}</h2>
        <p className="product-card-description">{product.description}</p>

        <ul className="product-feature-list">
          {product.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>

        <a
          className="business-link"
          href={product.website}
          target="_blank"
          rel="noreferrer"
        >
          Visit {product.name}
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}
