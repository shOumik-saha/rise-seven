import React, { useEffect, useRef, useState } from "react";

function shuffleArray(values) {
  const copy = [...values];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }
  return copy;
}

export default function WorkSection({ featuredCases, heroImages = [] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredListIndex, setHoveredListIndex] = useState(-1);
  const [hoverState, setHoverState] = useState({ index: -1, x: null, y: null });
  const carouselRef = useRef(null);
  const slideRefs = useRef([]);
  const randomizedHeroImagesRef = useRef(shuffleArray(heroImages));

  useEffect(() => {
    slideRefs.current = slideRefs.current.slice(0, featuredCases.length);
  }, [featuredCases.length]);

  useEffect(() => {
    randomizedHeroImagesRef.current = shuffleArray(heroImages);
  }, [heroImages]);

  const scrollToSlide = (index) => {
    setActiveIndex(index);
    slideRefs.current[index]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleCarouselScroll = () => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const top = carousel.scrollTop;
    let nearestIndex = 0;
    let nearestDistance = Number.POSITIVE_INFINITY;

    slideRefs.current.forEach((slide, index) => {
      if (!slide) return;
      const distance = Math.abs(slide.offsetTop - top);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestIndex = index;
      }
    });

    if (nearestIndex !== activeIndex) {
      setActiveIndex(nearestIndex);
    }
  };

  const hoverListItem = (index) => {
    setHoveredListIndex(index);
    setActiveIndex(index);
    slideRefs.current[index]?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  const getImageForCase = (item, index) => {
    if (!heroImages.length) {
      return item.image;
    }
    const pool = randomizedHeroImagesRef.current;
    return pool[index % pool.length] || item.image;
  };

  return (
    <section className="work-showcase" aria-label="Featured work">
      <div className="work-showcase__left">
        <p className="work-showcase__eyebrow">Featured Work</p>

        <div className="work-showcase__list" role="list">
          {featuredCases.map((item, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={item.id || `${item.brand}-${item.years}-${index}`}
                className={`work-showcase__item ${isActive ? "is-active" : ""}`}
                type="button"
                onClick={() => scrollToSlide(index)}
                onMouseEnter={() => hoverListItem(index)}
                onFocus={() => hoverListItem(index)}
                onMouseLeave={() => setHoveredListIndex(-1)}
                onBlur={() => setHoveredListIndex(-1)}
                role="listitem"
              >
                <span className="work-showcase__brand">{item.brand}</span>
                {item.years ? <span className="work-showcase__years">{item.years}</span> : null}
              </button>
            );
          })}
        </div>
      </div>

      <div className="work-showcase__carousel" ref={carouselRef} onScroll={handleCarouselScroll}>
        {featuredCases.map((item, index) => (
          <article
            key={`${item.id || item.brand}-${item.category}-${index}`}
            className="work-showcase__slide"
            ref={(node) => {
              slideRefs.current[index] = node;
            }}
          >
            <a
              className={`work-showcase__media ${hoveredListIndex === index ? "is-linked-hover" : ""}`}
              href={item.url}
              style={{
                "--overlay-color": item.overlayColor || "#ecd0bb",
                "--cursor-x": `${hoverState.x ?? 0}px`,
                "--cursor-y": `${hoverState.y ?? 0}px`
              }}
              onMouseEnter={(event) => {
                const bounds = event.currentTarget.getBoundingClientRect();
                setActiveIndex(index);
                setHoverState({
                  index,
                  x: event.clientX - bounds.left,
                  y: event.clientY - bounds.top
                });
              }}
              onMouseLeave={() => setHoverState((previous) => ({ ...previous, index: -1 }))}
              onMouseMove={(event) => {
                const bounds = event.currentTarget.getBoundingClientRect();
                setHoverState({
                  index,
                  x: event.clientX - bounds.left,
                  y: event.clientY - bounds.top
                });
              }}
            >
              <img src={getImageForCase(item, index)} alt={item.brand} loading="lazy" decoding="async" />

              <div className="work-showcase__overlay">
                <p>{item.summary}</p>
              </div>

              <span
                className={`work-showcase__cursor ${hoverState.index === index && hoverState.x !== null && hoverState.y !== null ? "is-visible" : ""}`}
                aria-hidden="true"
              >
                <svg viewBox="0 0 24 24">
                  <path d="M5 19L19 5M10 5H19V14" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </span>

              <span className="work-showcase__chip">
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  <circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="2" />
                  <path d="M12.8 12.8L17 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
                {item.category}
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M4 15L15 4M8 4H15V11" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </span>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
