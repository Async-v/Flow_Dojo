import Button from "../Button/Button";
import styles from "./HeroText.module.css";

const HeroText = ({
  eyebrow,
  title,
  description,
  primaryLabel = "Talk to Expert",
  primaryHref = "#contact",
  onPrimaryClick,
  secondaryLabel,
  secondaryHref = "#success-stories",
  onSecondaryClick,
  className = "",
}) => {
  return (
    <div className={`${styles.heroText} ${className}`.trim()}>
      {eyebrow && (
        <p className={styles.eyebrow}>
          <span className={styles.eyebrowDot} aria-hidden="true" />
          <span>{eyebrow}</span>
        </p>
      )}

      {title && <h1 className={styles.title}>{title}</h1>}

      {description && <p className={styles.description}>{description}</p>}

      {(primaryLabel || secondaryLabel) && (
        <div className={styles.actions}>
          {primaryLabel && (
            <Button
              href={onPrimaryClick ? undefined : primaryHref}
              onClick={onPrimaryClick}
            >
              {primaryLabel}
            </Button>
          )}

          {secondaryLabel &&
            (onSecondaryClick ? (
              <button
                type="button"
                onClick={onSecondaryClick}
                className={styles.secondaryLink}
              >
                {secondaryLabel}
              </button>
            ) : (
              <a href={secondaryHref} className={styles.secondaryLink}>
                {secondaryLabel}
              </a>
            ))}
        </div>
      )}
    </div>
  );
};

export default HeroText;
