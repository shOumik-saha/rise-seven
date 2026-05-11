import React, { useMemo } from "react";

const image = (path) => `/assets/${path}`;

const serviceImageFallbacks = [
  image("service-digital-pr.png"),
  image("service-social.png"),
  image("service-content-experience.png"),
  image("service-onsite-seo.png"),
  image("service-social-seo.png"),
  image("service-b2b.png")
];

function shuffleArray(values) {
  const copy = [...values];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }
  return copy;
}

export default function ServicesSection({ servicePills, heroImages = [] }) {
  const services = useMemo(() => {
    return servicePills.map((label) => ({
      label,
      url: "https://riseatseven.com/services/"
    }));
  }, [servicePills]);

  const hoverImages = useMemo(() => {
    const source = heroImages.length ? heroImages : serviceImageFallbacks;
    return shuffleArray(source);
  }, [heroImages]);

  const leftColumn = services.filter((_, index) => index % 2 === 0);
  const rightColumn = services.filter((_, index) => index % 2 === 1);

  const renderCtaLabel = (label) => (
    <span className="services-cta__label">
      <span>
        <span>{label}</span>
        <span className="services-cta__arrow" aria-hidden="true">
          ↗
        </span>
      </span>
      <span>
        <span>{label}</span>
        <span className="services-cta__arrow" aria-hidden="true">
          ↗
        </span>
      </span>
    </span>
  );

  const renderServiceItem = (service, localIndex, offset = 0) => {
    const imagePath = hoverImages[(localIndex + offset) % hoverImages.length];
    return (
      <a key={service.label} className="services-item" href={service.url}>
        <span className="services-item__chip" aria-hidden="true">
          <img src={imagePath} alt="" loading="lazy" decoding="async" />
        </span>

        <span className="services-item__content">
          <span className="services-item__arrow" aria-hidden="true">
            ↗
          </span>
          <span className="services-item__text">{service.label}</span>
        </span>
      </a>
    );
  };

  return (
    <section className="services-preview">
      <div className="services-top-row">
        <a className="touch-button services-cta services-cta--explore" href="https://riseatseven.com/work/">
          {renderCtaLabel("Explore Our Work")}
        </a>
      </div>

      <div className="services-heading-row">
        <h2>
          <span>Our</span>
          <img src="/assets/industries-b2b.png" alt="" loading="lazy" decoding="async" />
          <span>Services</span>
        </h2>

        <a className="touch-button services-cta services-cta--all" href="https://riseatseven.com/services/">
          {renderCtaLabel("View All Services")}
        </a>
      </div>

      <div className="services-grid">
        <div className="services-column">
          {leftColumn.map((service, index) => renderServiceItem(service, index, 0))}
        </div>

        <div className="services-column">
          {rightColumn.map((service, index) => renderServiceItem(service, index, leftColumn.length))}
        </div>
      </div>
    </section>
  );
}
