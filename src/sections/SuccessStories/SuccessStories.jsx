import { useState } from "react";
import HeroText from "../../components/HeroText/HeroText";
import Button from "../../components/Button/Button";
import styles from "./SuccessStories.module.css";

const stories = [
  {
    id: "01",
    number: "01",
    metric: "3.2x",
    description: "Faster Core Banking Deployment Across Regional Markets",
    image: "/imgs/card-img.jpg",
    collapsedOverlay: "rgba(0, 102, 235, 0.92)",
    href: "#story-01",
  },
  {
    id: "02",
    number: "02",
    metric: "94%",
    description: "On-Device Analysis & Data Management for Ear Infection Assessment",
    image: "/imgs/card-img.jpg",
    collapsedOverlay: "rgba(0, 62, 194, 0.9)",
    href: "#story-02",
  },
  {
    id: "03",
    number: "03",
    metric: "60M+",
    description: "Monthly Transactions Powered by Resilient Cloud Architecture",
    image: "/imgs/card-img.jpg",
    collapsedOverlay: "rgba(0, 24, 102, 0.94)",
    href: "#story-03",
  },
];

const SuccessStories = () => {
  // Center card (index 1) is expanded by default
  const [activeIndex, setActiveIndex] = useState(1);

  return (
    <section id="success-stories" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.left}>
          <HeroText
            as="h2"
            eyebrow="Success Stories"
            title={
              <>
                Production
                <br />
                Outcomes,
                <br />
                Not Pilots.
              </>
            }
            description="From clinical AI to core banking to enterprise platforms. Systems serving millions of users, launched on time, running at scale."
            primaryLabel="All Success Stories"
            primaryVariant="blue"
            primaryHref="#all-success-stories"
          />
        </div>

        <div className={styles.right}>
          <div className={styles.cardsWrapper}>
            {stories.map((story, index) => {
              const isActive = activeIndex === index;

              return (
                <article
                  key={story.id}
                  className={`${styles.card} ${isActive ? styles.active : ""}`}
                  style={{ "--collapsed-overlay": story.collapsedOverlay }}
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  tabIndex={0}
                >
                  <img
                    src={story.image}
                    alt=""
                    className={styles.cardImage}
                    aria-hidden="true"
                  />

                  <div className={styles.overlay} aria-hidden="true" />

                  <div className={styles.collapsedContent} aria-hidden={isActive}>
                    <span className={styles.cardNumber}>{story.number}</span>
                    <div className={styles.verticalLogoWrap}>
                      <img
                        src="/logs.png"
                        alt="LGPSM"
                        className={styles.verticalLogo}
                      />
                    </div>
                  </div>

                  <div className={styles.expandedContent} aria-hidden={!isActive}>
                    <div className={styles.expandedTop}>
                      <img
                        src="/logs.png"
                        alt="LGPSM"
                        className={styles.expandedLogo}
                      />
                    </div>

                    <div className={styles.expandedBottom}>
                      <p className={styles.metric}>{story.metric}</p>

                      <div className={styles.storyMeta}>
                        <p className={styles.storyDescription}>
                          {story.description}
                        </p>
                        <Button variant="light" href={story.href}>
                          Read More
                        </Button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SuccessStories;
