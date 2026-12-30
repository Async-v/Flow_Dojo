import HeroText from "../../components/HeroText/HeroText";
import Marquee from "../../components/Marquee/Marquee";
import styles from "./Hero.module.css";

const Hero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.left}>
          <div className={styles.textBlock}>
            <HeroText
              eyebrow="AI & Software Engineering Consultancy"
              title={
                <>
                  Building AI &amp; Software
                  <br />
                  Systems That Power
                  <br />
                  Your Next Decade.
                </>
              }
              description="An AI-native software engineering consultancy for production AI, mission-critical platforms, and the systems your business depends on."
              primaryLabel="Talk to Expert"
              primaryHref="#contact"
              secondaryLabel="See Success Stories"
              secondaryHref="#success-stories"
            />
          </div>

          <div className={styles.marqueeBlock}>
            <Marquee label="Trusted by clients around the world" />
          </div>
        </div>

        <div className={styles.right}>
          <img
            src="/imgs/hero.svg"
            alt="AI and software system metrics diagram"
            className={styles.heroImage}
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
