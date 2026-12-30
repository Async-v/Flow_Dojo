import styles from "./Marquee.module.css";

const defaultLogos = [
  { src: "/imgs/company1.png", alt: "Company 1" },
  { src: "/imgs/company2.png", alt: "Company 2" },
  { src: "/imgs/company3.png", alt: "Company 3" },
  { src: "/imgs/company4.png", alt: "Company 4" },
  { src: "/imgs/company5.png", alt: "Company 5" },
  { src: "/imgs/company6.png", alt: "Company 6" },
  { src: "/imgs/company7.png", alt: "Company 7" },
  { src: "/imgs/company8.png", alt: "Company 8" },
  { src: "/imgs/company9.png", alt: "Company 9" },
];

const Marquee = ({
  label,
  logos = defaultLogos,
  duration = 28,
  className = "",
}) => {
  return (
    <div className={`${styles.marqueeWrapper} ${className}`.trim()}>
      {label && <p className={styles.label}>{label}</p>}

      <div className={styles.viewport}>
        <div
          className={styles.track}
          style={{ animationDuration: `${duration}s` }}
        >
          <ul className={styles.group}>
            {logos.map((logo, index) => (
              <li key={`${logo.src}-${index}`} className={styles.logoItem}>
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className={styles.logoImage}
                />
              </li>
            ))}
          </ul>

          <ul className={styles.group} aria-hidden="true">
            {logos.map((logo, index) => (
              <li
                key={`dup-${logo.src}-${index}`}
                className={styles.logoItem}
              >
                <img src={logo.src} alt="" className={styles.logoImage} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Marquee;
