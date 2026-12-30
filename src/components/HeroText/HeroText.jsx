import Button from "../Button/Button";
import styles from "./HeroText.module.css";

const HeroText = ({
  as: Heading = "h1",
  eyebrow,
  title,
  description,
  primaryLabel = "Talk to Expert",
  primaryHref = "#contact",
  primaryVariant = "primary",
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

      {title && <Heading className={styles.title}>{title}</Heading>}

      {description && <p className={styles.description}>{description}</p>}

      {(primaryLabel || secondaryLabel) && (
        <div className={styles.actions}>
          {primaryLabel && (
            <Button
              variant={primaryVariant}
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
