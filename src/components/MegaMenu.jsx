import React from "react";
import AnimatedLabel from "./AnimatedLabel";

export default function MegaMenu({
  menuIsOpen,
  activeMenu,
  activeItems,
  activeImage,
  onSetActiveImage,
  onClearCloseTimer,
  onCloseMenu
}) {
  return (
    <section
      className={`mega-menu ${menuIsOpen ? "active" : ""}`}
      id="megaMenu"
      aria-label="Expanded navigation"
      onMouseEnter={onClearCloseTimer}
      onMouseLeave={() => onCloseMenu()}
    >
      {activeMenu ? (
        <>
          <div className="mega-columns">
            {activeMenu.columns.map((column, columnIndex) => (
              <div className="mega-column" key={`column-${columnIndex}`}>
                <div className="mega-label">{columnIndex === 0 ? activeMenu.label || "" : ""}</div>
                {column.map((item) => {
                  const isItemActive = item.image === activeImage;

                  return (
                    <a
                      key={item.title}
                      className={`mega-option ${isItemActive ? "is-active" : ""}`}
                      style={{ "--option-size": activeMenu.optionSize || "22px" }}
                      href={item.url}
                      onMouseEnter={() => onSetActiveImage(item.image)}
                      onFocus={() => onSetActiveImage(item.image)}
                    >
                      <span>{item.title}</span>
                      <span>{item.title}</span>
                    </a>
                  );
                })}
              </div>
            ))}
          </div>

          <div className="mega-media">
            {activeItems.map((item) => (
              <img
                key={`menu-image-${item.title}`}
                className={activeImage === item.image ? "active" : ""}
                src={item.image}
                alt=""
              />
            ))}

            {activeMenu.allLabel ? (
              <a className="touch-button mega-all" href={activeMenu.allUrl}>
                <AnimatedLabel label={activeMenu.allLabel} />
              </a>
            ) : null}
          </div>
        </>
      ) : null}
    </section>
  );
}
