import React, { useState } from "react";

const posts = [
  {
    title: "Rise at Seven Appoints Hollie Lovell as Senior Operations Lead",
    image: "/assets/whatsnew1.jpg",
    author: "Ray Saddiq",
    avatar: "/assets/author1.jpg",
    readTime: "3 mins",
    tag: ""
  },
  {
    title: "Rise at Seven Exits Sheffield and Triples Manchester as new HQ as they go for global expansion",
    image: "/assets/whatsnew2.jpg",
    author: "Ray Saddiq",
    avatar: "/assets/author1.jpg",
    readTime: "5 mins",
    tag: ""
  },
  {
    title: "Ryan McNamara Is Now Rise at Seven's Global Operations Director",
    image: "/assets/whatsnew3.jpg",
    author: "Carrie Rose",
    avatar: "/assets/author2.jpg",
    readTime: "4 mins",
    tag: "News"
  }
];

const ClockIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="whats-new-card__clock"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const CursorIcon = () => (
  <svg viewBox="0 0 24 24">
    <path d="M5 19L19 5M10 5H19V14" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

const renderCtaLabel = (label) => (
  <span className="services-cta__label">
    <span>
      <span>{label}</span>
      <span className="services-cta__arrow" aria-hidden="true">↗</span>
    </span>
    <span>
      <span>{label}</span>
      <span className="services-cta__arrow" aria-hidden="true">↗</span>
    </span>
  </span>
);

export default function WhatsNewSection() {
  const [hoverState, setHoverState] = useState({ index: -1, x: null, y: null });

  const updateCursor = (event, index) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    setHoverState({
      index,
      x: event.clientX - bounds.left,
      y: event.clientY - bounds.top
    });
  };

  return (
    <section className="whats-new" aria-labelledby="whats-new-title">
      <div className="whats-new__header">
        <h2 id="whats-new-title">
          <span>What's</span>
          <img src="/assets/whatsnewhead.jpg" alt="" loading="lazy" decoding="async" />
          <span>New</span>
        </h2>
        <a className="touch-button services-cta services-cta--explore" href="https://riseatseven.com/work/">
          {renderCtaLabel("Explore Our Work")}
        </a>
      </div>

      <div className="whats-new__grid" aria-label="Latest thoughts">
        {posts.map((post, index) => (
          <a
            className="whats-new-card"
            href="https://riseatseven.com/thoughts/"
            key={post.title}
            style={{
              "--cursor-x": `${hoverState.x ?? 0}px`,
              "--cursor-y": `${hoverState.y ?? 0}px`
            }}
            onMouseEnter={(e) => updateCursor(e, index)}
            onMouseLeave={() => setHoverState((prev) => ({ ...prev, index: -1 }))}
            onMouseMove={(e) => updateCursor(e, index)}
          >
            <span className="whats-new-card__media">
  <img src={post.image} alt="" loading="lazy" decoding="async" />

  <div className="whats-new-card__overlay">
    <img src={post.image} alt="" aria-hidden="true" />
  </div>

  {/* ✅ Meta moved inside media, pinned to bottom */}
  <span className="whats-new-card__meta">
    <span className="whats-new-card__author">
      <img src={post.avatar} alt="" loading="lazy" decoding="async" />
      <span>{post.author}</span>
    </span>
    <span className="whats-new-card__time">
      <ClockIcon />
      <span>{post.readTime}</span>
    </span>
  </span>

  {post.tag ? <span className="whats-new-card__tag">{post.tag}</span> : null}

  <span
    className={`work-showcase__cursor whats-new-card__cursor ${
      hoverState.index === index && hoverState.x !== null ? "is-visible" : ""
    }`}
    aria-hidden="true"
  >
    <CursorIcon />
  </span>
</span>

            <span className="whats-new-card__body">
              <span className="whats-new-card__meta">
                <span className="whats-new-card__author">
                  <img src={post.avatar} alt="" loading="lazy" decoding="async" />
                  <span>{post.author}</span>
                </span>
                <span className="whats-new-card__time">
                  <ClockIcon />
                  <span>{post.readTime}</span>
                </span>
              </span>
              <span className="whats-new-card__title">{post.title}</span>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}