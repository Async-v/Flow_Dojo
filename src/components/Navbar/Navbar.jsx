import { FiChevronDown } from "react-icons/fi";
import Button from "../Button/Button";
import styles from "./Navbar.module.css";

const navItems = [
  { label: "Expertise", href: "#expertise", hasDropdown: true },
  { label: "Service", href: "#service", hasDropdown: true },
  { label: "Industries", href: "#industries", hasDropdown: true },
  { label: "Success Stories", href: "#success-stories", hasDropdown: false },
  { label: "Insight", href: "#insight", hasDropdown: true },
  { label: "Company", href: "#company", hasDropdown: true },
];

const Navbar = () => {
  return (
    <header className={styles.header}>
      <nav className={styles.navbar} aria-label="Main navigation">
        <div className={styles.left}>
          <a href="/" className={styles.logoLink} aria-label="LGPSM Home">
            <img
              src="/logo.png"
              alt="LGPSM"
              className={styles.logo}
            />
          </a>

          <ul className={styles.navList}>
            {navItems.map((item) => (
              <li key={item.label} className={styles.navItem}>
                <a href={item.href} className={styles.navLink}>
                  <span>{item.label}</span>
                  {item.hasDropdown && (
                    <FiChevronDown
                      className={styles.chevron}
                      aria-hidden="true"
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.right}>
          <Button href="#contact">Let&apos;s talk with us</Button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
