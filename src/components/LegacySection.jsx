import React, { useEffect, useRef, useState } from "react";
import lottie from "lottie-web";

const legacyCards = [
  {
    title: "Pioneers",
    image: "/assets/legacy1.jpg",
    lottie: "",
    tone: "dark",
    lines: [
      "We're dedicated to creating the industry narrative that others follow 3 years from now. We paved the path for creative SEO, multi-channel search with Digital PR, and Social Search and we will continue to do it.",
      "We're on a mission to be the first search-first agency to win a Cannes Lion disrupting the status quo."
    ]
  },
  {
    title: "Award Winning",
    image: "/assets/legacy2.jpg",
    lottie: "",
    tone: "mint",
    lines: [
      "A roll top bath full of 79 awards. Voted The Drum's best agency outside of London.",
      "We are official judges for industry awards including Global Search Awards and Global Content Marketing Awards."
    ]
  },
  {
    title: "Speed",
    image: "/assets/legacy3.jpg",
    lottie: "",
    tone: "light",
    lines: [
      "People ask us why we are called Rise at Seven. Ever heard the saying early bird catches the worm?",
      "Google is moving fast, but humans are moving faster. We chase consumers, not algorithms, and take ideas to results in 60 minutes."
    ]
  }
];

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const easeInOutCubic = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - ((-2 * t + 2) ** 3) / 2);

function LegacyCardMedia({ card }) {
  const lottieRef = useRef(null);
  const [canAnimate, setCanAnimate] = useState(true);
  const [isLottieReady, setIsLottieReady] = useState(false);
  const [lottieFailed, setLottieFailed] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPref = () => setCanAnimate(!mediaQuery.matches);
    updateMotionPref();

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", updateMotionPref);
      return () => mediaQuery.removeEventListener("change", updateMotionPref);
    }

    mediaQuery.addListener(updateMotionPref);
    return () => mediaQuery.removeListener(updateMotionPref);
  }, []);

  useEffect(() => {
    if (!card.lottie || !canAnimate || !lottieRef.current || lottieFailed) return;

    setIsLottieReady(false);

    const animation = lottie.loadAnimation({
      container: lottieRef.current,
      renderer: "svg",
      loop: true,
      autoplay: true,
      path: card.lottie,
      rendererSettings: {
        preserveAspectRatio: "xMidYMid slice"
      }
    });

    const handleLoaded = () => setIsLottieReady(true);
    const handleFailed = () => {
      setLottieFailed(true);
      setIsLottieReady(false);
    };

    animation.addEventListener("DOMLoaded", handleLoaded);
    animation.addEventListener("data_failed", handleFailed);

    return () => {
      animation.removeEventListener("DOMLoaded", handleLoaded);
      animation.removeEventListener("data_failed", handleFailed);
      animation.destroy();
    };
  }, [canAnimate, card.lottie, lottieFailed]);

  const showLottie = Boolean(card.lottie && canAnimate && !lottieFailed);

  return (
    <div className="legacy-card__image legacy-card__media">
      {showLottie ? (
        <div
          className={`legacy-card__lottie ${isLottieReady ? "is-ready" : ""}`}
          ref={lottieRef}
          aria-hidden="true"
        />
      ) : null}
      <img
        className={`legacy-card__image-fallback ${isLottieReady && showLottie ? "is-hidden" : ""}`}
        src={card.image}
        alt=""
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}

export default function LegacySection() {
  const sectionRef = useRef(null);
  const stackRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [stackConfig, setStackConfig] = useState({ behindOffset: 18, behindRotate: 1.4 });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 1;
      const scrollDistance = rect.height - viewportHeight;
      if (scrollDistance <= 0) {
        setProgress(0);
        return;
      }

      const nextProgress = clamp(-rect.top / scrollDistance, 0, 1);
      setProgress((prev) => (Math.abs(prev - nextProgress) > 0.001 ? nextProgress : prev));
    };

    const requestUpdate = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    requestUpdate();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  useEffect(() => {
    const readStackConfig = () => {
      const stack = stackRef.current;
      if (!stack) return;
      const style = window.getComputedStyle(stack);
      const behindOffset = parseFloat(style.getPropertyValue("--behind-offset")) || 18;
      const behindRotate = parseFloat(style.getPropertyValue("--behind-rotate")) || 1.4;
      setStackConfig({ behindOffset, behindRotate });
    };

    readStackConfig();
    window.addEventListener("resize", readStackConfig);
    return () => window.removeEventListener("resize", readStackConfig);
  }, []);

  const getCardStyle = (index) => {
    const segment = 1 / legacyCards.length;
    const peelFirst = easeInOutCubic(clamp((progress - segment) / segment, 0, 1));
    const peelSecond = easeInOutCubic(clamp((progress - segment * 2) / segment, 0, 1));

    const peel = index === 0 ? peelFirst : index === 1 ? peelSecond : 0;
    const promote = index === 1 ? peelFirst : index === 2 ? peelFirst + peelSecond : 0;

    // Base stacked pose: black on top, mint/white peeking from top-left.
    // Slight scale-up on back cards keeps their edges visible around the front card.
    const baseX = [0, -14, -28][index];
    const baseY = [0, -2, -4][index];
    const baseRotate = [3.2, 6.8, 10.4][index];
    const baseScale = [1, 1, 1][index];

    // Rotational peel arc:
    // starts with a slight twist, then swings up-left as it exits.
    const arc = Math.sin(peel * Math.PI);
    const x = baseX - peel * 38 - arc * 34;
    const y = baseY - promote * stackConfig.behindOffset - peel * 860 - arc * 132;
    const rotate = baseRotate + arc * -2.5 - peel * 16;
    const scale = baseScale + promote * 0.015 - peel * 0.12;

    return {
      zIndex: legacyCards.length - index,
      opacity: 1,
      boxShadow: "0 30px 88px rgba(0, 0, 0, 0.22)",
      transform: `translate3d(${x}px, ${y}px, 0) rotate(${rotate}deg) scale(${scale})`
    };
  };

  return (
    <section className="legacy-section" ref={sectionRef} aria-labelledby="legacy-heading">
      <div className="legacy-section__sticky">
        <h2 className="legacy-section__eyebrow" id="legacy-heading">
          <b>Legacy In The Making</b>
        </h2>

        <div className="legacy-stack" role="list" aria-label="Legacy cards" ref={stackRef}>
          {legacyCards.map((card, index) => (
            <article
              className={`legacy-card legacy-card--${card.tone}`}
              key={card.title}
              role="listitem"
              style={getCardStyle(index)}
            >
              <LegacyCardMedia card={card} />
              <h3>{card.title}</h3>
              <p>{card.lines[0]}</p>
              <p>{card.lines[1]}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
