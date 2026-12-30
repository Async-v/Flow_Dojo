import { FiArrowUpRight } from "react-icons/fi";
import styles from "./Button.module.css";

const Button = ({
  children,
  href,
  onClick,
  type = "button",
  icon = <FiArrowUpRight />,
  className = "",
  ...rest
}) => {
  const combinedClassName = `${styles.button} ${className}`.trim();

  const content = (
    <>
      <span className={styles.label}>{children}</span>
      {icon && (
        <span className={styles.iconBox} aria-hidden="true">
          {icon}
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <a href={href} className={combinedClassName} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={combinedClassName}
      {...rest}
    >
      {content}
    </button>
  );
};

export default Button;
