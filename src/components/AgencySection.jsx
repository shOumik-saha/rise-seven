import React from "react";

export default function AgencySection({ agencyLogos }) {
  return (
    <section className="agency-strip" aria-label="The agency behind">
      <div className="agency-row">
        <div className="agency-strip__intro">
          <p className="eyebrow">The agency behind</p>
        </div>
        <div className="agency-marquee">
          <div className="agency-marquee__track">
            {[...agencyLogos, ...agencyLogos].map((logo, index) => (
              <div className={`agency-logo agency-logo--${logo.key}`} key={`${logo.key}-${index}`}>
                <img
                  className="agency-logo-img"
                  src={logo.src || `https://logos.hunter.io/${logo.domain}?format=svg`}
                  alt={`${logo.name} logo`}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
