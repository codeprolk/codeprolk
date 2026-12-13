import React from 'react';

const offers = [
  'Products — digital platforms designed to make everyday work simpler.',
  'AI & Generative AI — useful applications, agents, and intelligent automation.',
  'Software Engineering — reliable web, backend, and integrated systems.',
  'Data & Education — business insight and practical technology training.',
];

function About() {
  return (
    <section className="about-page">
      <div className="about-page-grid" aria-hidden="true" />
      <div className="about-page-orb about-page-orb-one" aria-hidden="true" />
      <div className="about-page-orb about-page-orb-two" aria-hidden="true" />

      <div className="about-page-inner">
        <header className="about-hero">
          <div className="about-hero-copy">
            <p className="about-page-tag">CODEPRO LK / ABOUT US</p>

            <h1>Building Intelligent Technology Solutions.</h1>

            <p>
              CodeProLK is a technology company building digital products,
              delivering AI and software engineering solutions, and helping
              people develop practical skills for a changing world.
            </p>
          </div>

          <div className="about-hero-panel">
            <span className="about-focus-label">Our Focus</span>

            <h2>Technology with practical impact.</h2>

            <p>
              We bring product thinking, engineering, AI, analytics, and
              professional learning together to solve real problems and create
              lasting value.
            </p>
          </div>
        </header>

        <div className="about-story-layout">
          <aside className="about-story-label">
            <span>01</span>
            <p>Mission</p>
          </aside>

          <article className="about-story-card about-mission-card">
            <h2>Our Mission</h2>

            <p>
              We build and grow our own technology products, partner with
              organisations to deliver useful software and AI solutions, and
              share practical learning that helps individuals develop
              future-ready technology skills.
            </p>
          </article>
        </div>

        <div className="about-story-layout about-offer-layout">
          <aside className="about-story-label">
            <span>02</span>
            <p>What We Offer</p>
          </aside>

          <article className="about-story-card">
            <div className="about-section-heading">
              <h2>What We Offer</h2>

              <p>
                We build products, deliver services, and educate people through
                work designed around practical outcomes.
              </p>
            </div>

            <div className="about-offer-grid">
              {offers.map((offer, index) => (
                <div className="about-offer-card" key={offer}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <p>{offer}</p>
                </div>
              ))}
            </div>
          </article>
        </div>

        <div className="about-contact-panel">
          <div>
            <p className="about-page-tag">CONTACT</p>

            <h2>Let’s build something meaningful together.</h2>

            <p>
              For inquiries, collaborations or hiring, reach us at{' '}
              <strong>codeprolkyt@gmail.com</strong>.
            </p>
          </div>

          <a className="about-contact-button" href="mailto:codeprolkyt@gmail.com">
            Email Us
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default About;