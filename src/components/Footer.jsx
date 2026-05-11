import React, { useState } from "react";

const socialLinks = [
  { label: "Facebook", href: "https://facebook.com", icon: "f" },
  { label: "X", href: "https://x.com", icon: "𝕏" },
  { label: "LinkedIn", href: "https://linkedin.com", icon: "in" },
  { label: "YouTube", href: "https://youtube.com", icon: "▶" },
  { label: "TikTok", href: "https://tiktok.com", icon: "♪" },
  { label: "Instagram", href: "https://instagram.com", icon: "◎" },
];

const navColumns = [
  {
    links: ["Services", "Work", "About", "Culture", "Meet The Risers"],
  },
  {
    links: ["Testimonials", "Blog & Resources", "Webinars", "Careers"],
  },
  {
    links: ["Sheffield", "Manchester", "London", "New York", "Contact"],
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted:", email);
  };

  const renderNavLabel = (label) => (
    <span className="site-footer__nav-label">
      <span>{label}</span>
      <span>{label}</span>
    </span>
  );

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__top">
          <div className="site-footer__newsletter">
            <p className="site-footer__newsletter-heading">Stay updated with Rise news</p>
            <form className="site-footer__form" onSubmit={handleSubmit}>
              <input
                className="site-footer__input"
                type="email"
                placeholder="Your Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button className="site-footer__submit" type="submit" aria-label="Submit">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                >
                  <path d="M5 19L19 5M10 5H19V14" />
                </svg>
              </button>
            </form>

            <div className="site-footer__socials">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="site-footer__social-link"
                  aria-label={s.label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="site-footer__social-icon">{s.icon}</span>
                  <svg
                    width="11"
                    height="11"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  >
                    <path d="M5 19L19 5M10 5H19V14" />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div className="site-footer__links-wrap">
            {navColumns.map((col, i) => (
              <nav key={i} className="site-footer__nav-col">
                {col.links.map((link) => (
                  <a key={link} href="#" className="site-footer__nav-link">
                    {renderNavLabel(link)}
                  </a>
                ))}
              </nav>
            ))}
          </div>
        </div>

        <div className="site-footer__brand" aria-hidden="true">
          Rise at Seven<span className="site-footer__registered">®</span>
        </div>

        <div className="site-footer__bottom">
          <span>© 2025 Rise at Seven Ltd. All rights reserved</span>
          <span className="site-footer__dot">•</span>
          <span>Company Number 11955187</span>
          <span className="site-footer__dot">•</span>
          <span>VAT Registered GB 322402945</span>
          <span className="site-footer__dot">•</span>
          <a href="#" className="site-footer__legal-link">Privacy Policy</a>
          <span className="site-footer__dot">•</span>
          <a href="#" className="site-footer__legal-link">Terms & conditions</a>
          <a href="#" className="site-footer__madeby">Website MadeByShape</a>
        </div>

      </div>
    </footer>
  );
}
