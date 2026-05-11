import React from "react";

export default function MobileMenu({
  mobileMenuOpen,
  mobileMenuSections,
  openMobileSections,
  mobileStandaloneLinks,
  onToggleSection
}) {
  return (
    <aside className={`mobile-menu ${mobileMenuOpen ? "active" : ""}`} id="mobileMenu" aria-label="Mobile navigation">
      {mobileMenuSections.map((section) => {
        const isOpen = Boolean(openMobileSections[section.key]);

        return (
          <section className={`mobile-section ${isOpen ? "open" : ""}`} key={section.key}>
            <button className="mobile-toggle" type="button" onClick={() => onToggleSection(section.key)}>
              {section.title}
              <span>+</span>
            </button>
            <div className="mobile-links">
              {section.links.map((item) => (
                <a key={`${section.key}-${item.title}`} href={item.url}>
                  {item.title}
                </a>
              ))}
            </div>
          </section>
        );
      })}

      {mobileStandaloneLinks.map((link) => (
        <section className="mobile-section" key={`mobile-${link.label}`}>
          <a className="mobile-toggle" href={link.url}>
            {link.label}
          </a>
        </section>
      ))}
    </aside>
  );
}
