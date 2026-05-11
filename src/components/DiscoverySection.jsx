import React from "react";

const discoveryTabs = [
  { label: "Our Story", url: "https://riseatseven.com/about/", active: true },
  { label: "Our Services", url: "https://riseatseven.com/services/" }
];

function DiscoveryArrowIcon() {
  return (
    <svg
      className="discovery-tab__icon"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M4 12L12 4M6 4H12V10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export default function DiscoverySection() {
  const renderTabs = (className) => (
    <div className={className} role="tablist" aria-label="Discovery links">
      {discoveryTabs.map((tab) => (
        <a
          key={`${className}-${tab.label}`}
          className={`discovery-tab ${tab.active ? "is-active" : ""}`}
          href={tab.url}
          role="tab"
          aria-selected={tab.active ? "true" : "false"}
        >
          <span className="discovery-tab__label">
            <span>
              <span>{tab.label}</span>
              <DiscoveryArrowIcon />
            </span>
            <span>
              <span>{tab.label}</span>
              <DiscoveryArrowIcon />
            </span>
          </span>
        </a>
      ))}
    </div>
  );

  return (
    <section className="discovery-section" aria-label="Discovery section">
      {renderTabs("discovery-tabs discovery-tabs--mobile")}

      <div className="discovery-section__copy">
        <p>
          A global team of search-first content marketers engineering semantic relevancy &amp; category signals for both the internet and people
        </p>
      </div>

      <div className="discovery-section__panel">
        <h2>
          <span>Driving Demand &amp;</span>
          <span>
            Discovery
            <img src="/assets/unnamed-6.webp" alt="" loading="lazy" decoding="async" />
          </span>
        </h2>
        {renderTabs("discovery-tabs discovery-tabs--desktop")}
      </div>
    </section>
  );
}
