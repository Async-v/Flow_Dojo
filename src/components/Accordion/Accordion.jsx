import { useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import styles from "./Accordion.module.css";

const Accordion = ({
  items = [],
  defaultOpenIndex = 0,
  className = "",
}) => {
  const [activeIndex, setActiveIndex] = useState(defaultOpenIndex);

  const handleToggle = (index) => {
    setActiveIndex(index);
  };

  return (
    <div className={`${styles.accordion} ${className}`.trim()}>
      {items.map((item, index) => {
        const isOpen = activeIndex === index;
        const panelId = `accordion-panel-${item.id || index}`;

        return (
          <div
            key={item.id || item.title}
            className={`${styles.item} ${isOpen ? styles.active : ""}`}
          >
            <div className={styles.headerRow}>
              <button
                type="button"
                className={styles.trigger}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => handleToggle(index)}
              >
                <span className={styles.title}>{item.title}</span>
              </button>

              {isOpen && item.href && (
                <a href={item.href} className={styles.readMore}>
                  <span>{item.linkLabel || "Read More"}</span>
                  <FiArrowUpRight
                    className={styles.readMoreIcon}
                    aria-hidden="true"
                  />
                </a>
              )}
            </div>

            <div
              id={panelId}
              className={styles.panelWrapper}
              aria-hidden={!isOpen}
            >
              <div className={styles.panelInner}>
                <p className={styles.description}>{item.description}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Accordion;
