import React from 'react';

import softwareDevelopmentImage from '../assests/services/software-development.jpg';
import dataAnalyticsImage from '../assests/services/data-analytics.jpg';

const whatsappLink =
  'https://wa.me/94770874042?text=Hello%20CODEPRO%20LK%2C%20I%20would%20like%20to%20know%20more%20about%20your%20services.';

const serviceItems = [
  {
    number: '01',
    eyebrow: 'AI / Generative AI',
    title: 'AI & Generative AI Solutions',
    image:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Abstract artificial intelligence visualization',
    description:
      'Move beyond AI experiments. We build useful AI applications that bring language models, your business knowledge, and existing workflows together to reduce manual work and improve decisions.',
  },
  {
    number: '02',
    eyebrow: 'Product Engineering',
    title: 'Software Engineering',
    image: softwareDevelopmentImage,
    imageAlt: 'Software development workspace visual',
    description:
      'Build reliable digital experiences around the way your organisation works. We partner from product discovery through delivery, creating maintainable software that can grow with your business.',
  },
  {
    number: '03',
    eyebrow: 'Analytics / Decision Support',
    title: 'Data Analytics & Business Intelligence',
    image: dataAnalyticsImage,
    imageAlt: 'Data analytics and insight dashboard visual',
    description:
      'Make business data easier to trust and act on. We help teams bring information together, understand what is changing, and use clear insights to make more confident decisions.',
  },
  {
    number: '04',
    eyebrow: 'Connected Systems',
    title: 'Integration & Automation',
    image:
      'https://images.unsplash.com/photo-1510511459019-5dda7724fd87?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Algorithmic design and code visual',
    description:
      'Reduce repetitive work and make your tools work better together. We identify the right points to connect systems, automate handoffs, and give your team time back for higher-value work.',
  },
];

function Services() {
  return (
    <section className="services-page">
      <div className="services-page-inner">
        <header className="services-page-header">
          <p className="services-page-tag">CODEPRO LK / SERVICES</p>

          <h1>Our Services</h1>

          <p>
            We help individuals, startups, and businesses solve meaningful
            challenges with intelligent software, AI, and actionable data.
          </p>
        </header>

        <div className="services-page-showcase">
          {serviceItems.map((service, index) => (
            <article
              className={`services-page-card ${
                index % 2 !== 0 ? 'services-page-card-flipped' : ''
              }`}
              key={service.title}
            >
              <div className="services-page-image-shell">
                <img src={service.image} alt={service.imageAlt} loading="lazy" />

                <div className="services-page-image-layer" aria-hidden="true" />

                <span className="services-page-image-number">
                  {service.number}
                </span>
              </div>

              <div className="services-page-card-body">
                <p className="services-page-card-eyebrow">
                  {service.eyebrow}
                </p>

                <h2>{service.title}</h2>

                <p>{service.description}</p>

                <a
                  className="services-page-contact-btn"
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                >
                  CONTACT US
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;