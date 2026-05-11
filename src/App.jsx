import React from "react";
import AgencySection from "./components/AgencySection";
import DiscoverySection from "./components/DiscoverySection";
import HeroSection from "./components/HeroSection";
import LegacySection from "./components/LegacySection";
import MegaMenu from "./components/MegaMenu";
import MobileMenu from "./components/MobileMenu";
import ConsumerMarqueeSection from "./components/ConsumerMarqueeSection";
import ReadyRiseSection from "./components/ReadyRiseSection";
import ServicesSection from "./components/ServicesSection";
import WhatsNewSection from "./components/WhatsNewSection";
import WorkSection from "./components/WorkSection";
import Footer from "./components/Footer";
import {
  agencyLogos,
  desktopLinks,
  featuredCases,
  flattenMenuItems,
  heroDynamicImages,
  heroAwardLogos,
  menus,
  mobileStandaloneLinks,
  servicePills
} from "./data/siteData";
import useNavigationMenu from "./hooks/useNavigationMenu";

export default function App() {
  const {
    activeImage,
    activeItems,
    activeMenu,
    activeMenuKey,
    clearCloseTimer,
    closeMenu,
    isScrolled,
    menuIsOpen,
    mobileMenuOpen,
    mobileMenuSections,
    openMenu,
    openMobileSections,
    setActiveImage,
    toggleMobileMenu,
    toggleMobileSection
  } = useNavigationMenu({ menus, flattenMenuItems });

  return (
    <div className="site-shell" id="siteShell">
      <div
        className={`menu-backdrop ${menuIsOpen ? "active" : ""}`}
        id="menuBackdrop"
        onMouseEnter={() => closeMenu(0)}
        onClick={() => closeMenu(0)}
      ></div>

      <MegaMenu
        menuIsOpen={menuIsOpen}
        activeMenu={activeMenu}
        activeItems={activeItems}
        activeImage={activeImage}
        onSetActiveImage={setActiveImage}
        onClearCloseTimer={clearCloseTimer}
        onCloseMenu={closeMenu}
      />

      <MobileMenu
        mobileMenuOpen={mobileMenuOpen}
        mobileMenuSections={mobileMenuSections}
        openMobileSections={openMobileSections}
        mobileStandaloneLinks={mobileStandaloneLinks}
        onToggleSection={toggleMobileSection}
      />

      <main className={`page-content ${menuIsOpen ? "menu-open" : ""}`} id="pageContent">
        <HeroSection
          awardLogos={heroAwardLogos}
          menuIsOpen={menuIsOpen}
          isScrolled={isScrolled}
          activeMenuKey={activeMenuKey}
          mobileMenuOpen={mobileMenuOpen}
          desktopLinks={desktopLinks}
          heroImages={heroDynamicImages}
          onClearCloseTimer={clearCloseTimer}
          onCloseMenu={closeMenu}
          onOpenMenu={openMenu}
          onToggleMobileMenu={toggleMobileMenu}
        />
        <AgencySection agencyLogos={agencyLogos} />
        <DiscoverySection />
        <WorkSection featuredCases={featuredCases} heroImages={heroDynamicImages} />
        <ServicesSection servicePills={servicePills} heroImages={heroDynamicImages} />
        <ConsumerMarqueeSection />
        <LegacySection />
        <WhatsNewSection />
      </main>
      <ReadyRiseSection />
      <Footer />
    </div>
  );
}
