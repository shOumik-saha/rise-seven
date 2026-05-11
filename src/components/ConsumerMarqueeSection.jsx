import React, { useMemo, useRef, useState } from "react";

const marqueeItems = [
  {
    text: "Chasing Consumers",
    image: "/assets/Screenshot-2025-07-01-at-21.36.35.webp"
  },
  {
    text: "Not Algorithms",
    image: "/assets/unnamed-6.webp"
  }
];

export default function ConsumerMarqueeSection() {
  const sectionRef = useRef(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0, visible: false });
  const items = useMemo(() => [...marqueeItems, ...marqueeItems], []);

  const handlePointerMove = (event) => {
    const section = sectionRef.current;
    if (!section) return;
    const rect = section.getBoundingClientRect();
    setCursor({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      visible: true
    });
  };

  const showCursor = () => {
    setCursor((prev) => ({ ...prev, visible: true }));
  };

  const hideCursor = () => {
    setCursor((prev) => ({ ...prev, visible: false }));
  };

  return (
    <section
      className="consumer-marquee"
      ref={sectionRef}
      onMouseMove={handlePointerMove}
      onMouseEnter={showCursor}
      onMouseLeave={hideCursor}
    >
      <a
        className="consumer-marquee__link"
        href="https://riseatseven.com/contact/"
        aria-label="Send Us Your Brief"
      >
        <div className="consumer-marquee__viewport">
          <div className="consumer-marquee__inner">
            <div className="consumer-marquee__track" aria-hidden="true">
              {items.map((item, index) => (
                <article className="consumer-marquee__item" key={`a-${item.text}-${index}`}>
                  <h2>{item.text}</h2>
                  <div className="consumer-marquee__image">
                    <img src={item.image} alt="" loading="lazy" decoding="async" />
                  </div>
                </article>
              ))}
            </div>
            <div className="consumer-marquee__track" aria-hidden="true">
              {items.map((item, index) => (
                <article className="consumer-marquee__item" key={`b-${item.text}-${index}`}>
                  <h2>{item.text}</h2>
                  <div className="consumer-marquee__image">
                    <img src={item.image} alt="" loading="lazy" decoding="async" />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        <span
          aria-hidden="true"
          className={`consumer-marquee__cursor ${cursor.visible ? "is-visible" : ""}`}
          style={{ left: `${cursor.x}px`, top: `${cursor.y}px` }}
        >
          Send Us Your Brief
          <span>↗</span>
        </span>
      </a>
    </section>
  );
}
