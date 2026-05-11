import React from "react";
import SiteHeader from "./SiteHeader";
import HeroTopBanner from "./HeroTopBanner";

export default function HeroSection({
  awardLogos,
  menuIsOpen,
  isScrolled,
  activeMenuKey,
  mobileMenuOpen,
  desktopLinks,
  heroImages,
  onClearCloseTimer,
  onCloseMenu,
  onOpenMenu,
  onToggleMobileMenu
}) {
  const selectedHeroImage = React.useMemo(() => {
    if (!heroImages?.length) {
      return "";
    }

    const randomIndex = Math.floor(Math.random() * heroImages.length);
    return heroImages[randomIndex];
  }, [heroImages]);

  return (
    <>
      <HeroTopBanner />
      <section className="hero">
        <SiteHeader
          menuIsOpen={menuIsOpen}
          isScrolled={isScrolled}
          activeMenuKey={activeMenuKey}
          mobileMenuOpen={mobileMenuOpen}
          desktopLinks={desktopLinks}
          onClearCloseTimer={onClearCloseTimer}
          onCloseMenu={onCloseMenu}
          onOpenMenu={onOpenMenu}
          onToggleMobileMenu={onToggleMobileMenu}
        />

        <div className={`hero-body ${menuIsOpen ? "menu-open" : ""}`}>
          <div className="hero-media">
            <img className="hero-image active" src={selectedHeroImage} alt="" />
          </div>
          <div className="hero-tint"></div>

          <div className="hero-award">
            <span>#1 Most recommended</span>
            <br />
            <span>content marketing agency</span>
            <div className="hero-award-logos" aria-hidden="true">
              {awardLogos.map((logo) => (
                <img key={logo} src={logo} alt="" />
              ))}
            </div>
          </div>

          <div>
            <h2>
              <span className="hero-line hero-line-top">
                <span className="hero-word hero-word--1">We Create</span>
              </span>
              <span className="hero-line hero-line-bottom">
                <span className="hero-word hero-word--2">Category</span>
                <span className="hero-inline-image" aria-hidden="true">
                  <img className="hero-inline-frame active" src={selectedHeroImage} alt="" />
                </span>
                <span className="hero-word hero-word--3">Leaders</span>
              </span>
              <span className="hero-subline">on every searchable platform</span>
            </h2>
          </div>

          <p className="hero-left">
            Organic media planners creating, distributing &amp; optimising
            <br />
            search-first content for SEO, Social, PR, Ai and LLM search
          </p>
          <p className="hero-right">
            4 Global Offices serving
            <br />
            UK, USA (New York) &amp; EU
          </p>
        </div>
      </section>
    </>
  );
}
