import React from "react";
import AnimatedLabel from "./AnimatedLabel";

export default function SiteHeader({
  menuIsOpen,
  isScrolled,
  activeMenuKey,
  mobileMenuOpen,
  desktopLinks,
  onClearCloseTimer,
  onCloseMenu,
  onOpenMenu,
  onToggleMobileMenu
}) {
  return (
    <header className={`site-header ${menuIsOpen ? "menu-open" : ""} ${isScrolled ? "is-scrolled" : ""}`} id="siteHeader">
      <a href="#" className="brand" aria-label="Rise at Seven homepage">
        Rise at Seven
      </a>

      <nav
        className="desktop-nav"
        id="desktopNav"
        aria-label="Main navigation"
        onMouseEnter={onClearCloseTimer}
        onMouseLeave={() => onCloseMenu()}
      >
        {desktopLinks.map((link) => {
          const isActive = Boolean(link.menu) && link.menu === activeMenuKey;

          return (
            <a
              key={link.label}
              href={link.url}
              className={`nav-link ${isActive ? "is-active" : ""}`}
              data-menu={link.menu ?? undefined}
              onMouseEnter={() => {
                if (link.menu) {
                  onOpenMenu(link.menu);
                } else {
                  onCloseMenu(0);
                }
              }}
              onFocus={() => {
                if (link.menu) {
                  onOpenMenu(link.menu);
                } else {
                  onCloseMenu(0);
                }
              }}
            >
              {link.label}
              {link.menu ? <span>+</span> : null}
              {link.badge ? <sup>{link.badge}</sup> : null}
            </a>
          );
        })}
      </nav>

      <a className="touch-button desktop-cta" href="https://riseatseven.com/connect-with-us/">
        <AnimatedLabel label="Get in touch" />
      </a>

      <button
        className="menu-button"
        id="menuButton"
        type="button"
        aria-expanded={mobileMenuOpen}
        aria-controls="mobileMenu"
        onClick={onToggleMobileMenu}
      >
        <span></span>
        <span></span>
      </button>
    </header>
  );
}
