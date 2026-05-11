import { useCallback, useEffect, useMemo, useRef, useState } from "react";

export default function useNavigationMenu({ menus, flattenMenuItems }) {
  const [activeMenuKey, setActiveMenuKey] = useState(null);
  const [activeImage, setActiveImage] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openMobileSections, setOpenMobileSections] = useState({});
  const [isScrolled, setIsScrolled] = useState(false);
  const closeTimerRef = useRef(0);

  const activeMenu = activeMenuKey ? menus[activeMenuKey] : null;

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = 0;
    }
  }, []);

  const openMenu = useCallback(
    (menuKey) => {
      const menu = menus[menuKey];
      if (!menu) {
        return;
      }

      clearCloseTimer();
      if (activeMenuKey !== menuKey) {
        const firstItem = flattenMenuItems(menu)[0];
        setActiveImage(menu.defaultImage || firstItem?.image || null);
      }

      setActiveMenuKey(menuKey);
    },
    [activeMenuKey, clearCloseTimer, flattenMenuItems, menus]
  );

  const closeMenu = useCallback(
    (delay = 120) => {
      clearCloseTimer();
      closeTimerRef.current = window.setTimeout(() => {
        setActiveMenuKey(null);
        setActiveImage(null);
      }, delay);
    },
    [clearCloseTimer]
  );

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeMenu(0);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [closeMenu]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 18);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    return () => {
      clearCloseTimer();
    };
  }, [clearCloseTimer]);

  const mobileMenuSections = useMemo(() => {
    return Object.entries(menus).map(([key, menu]) => ({
      key,
      title: key.charAt(0).toUpperCase() + key.slice(1),
      links: flattenMenuItems(menu)
    }));
  }, [flattenMenuItems, menus]);

  const menuIsOpen = activeMenuKey !== null;
  const activeItems = activeMenu ? flattenMenuItems(activeMenu) : [];

  const toggleMobileMenu = useCallback(() => {
    setMobileMenuOpen((value) => !value);
  }, []);

  const toggleMobileSection = useCallback((sectionKey) => {
    setOpenMobileSections((previous) => ({
      ...previous,
      [sectionKey]: !previous[sectionKey]
    }));
  }, []);

  return {
    activeImage,
    activeItems,
    activeMenu,
    activeMenuKey,
    clearCloseTimer,
    closeMenu,
    menuIsOpen,
    isScrolled,
    mobileMenuOpen,
    mobileMenuSections,
    openMenu,
    openMobileSections,
    setActiveImage,
    toggleMobileMenu,
    toggleMobileSection
  };
}
