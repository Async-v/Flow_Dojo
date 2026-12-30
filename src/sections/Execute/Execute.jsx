import { useEffect, useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import HeroText from "../../components/HeroText/HeroText";
import styles from "./Execute.module.css";

const AUTO_SWITCH_MS = 5000;

const disciplines = [
  {
    id: "ai-ml",
    title: "AI & Machine Learning",
    description:
      "Production-grade ML pipelines, LLM integration, computer vision, and intelligent automation.",
    image: "/imgs/execute.png",
    imageAlt: "AI and machine learning pipeline architecture diagram",
    href: "#discipline-ai-ml",
  },
  {
    id: "edge-embedded",
    title: "Edge & Embedded",
    description:
      "Low-latency inference, firmware integration, and resilient software deployed directly to hardware.",
    image: "/imgs/execute.png",
    imageAlt: "Edge and embedded systems architecture diagram",
    href: "#discipline-edge-embedded",
  },
  {
    id: "cloud-engineering",
    title: "Cloud engineering",
    description:
      "Multi-region cloud infrastructure, Kubernetes orchestration, and automated reliability engineering.",
    image: "/imgs/execute.png",
    imageAlt: "Cloud engineering architecture diagram",
    href: "#discipline-cloud-engineering",
  },
  {
    id: "open-source-devtools",
    title: "Open source & devtools",
    description:
      "Custom SDKs, developer platforms, CLI tooling, and scalable open-source ecosystem engineering.",
    image: "/imgs/execute.png",
    imageAlt: "Open source and developer tooling diagram",
    href: "#discipline-open-source-devtools",
  },
  {
    id: "system-embedded",
    title: "System & Embedded",
    description:
      "High-throughput distributed backends, memory-safe runtimes, and performance-critical systems.",
    image: "/imgs/execute.png",
    imageAlt: "Systems and embedded engineering diagram",
    href: "#discipline-system-embedded",
  },
  {
    id: "gis-geospatial",
    title: "GIS & geospatial engineering",
    description:
      "Spatial data pipelines, real-time mapping systems, and large-scale satellite analytics.",
    image: "/imgs/execute.png",
    imageAlt: "GIS and geospatial engineering diagram",
    href: "#discipline-gis-geospatial",
  },
];

const Execute = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % disciplines.length);
    }, AUTO_SWITCH_MS);

    return () => clearTimeout(timer);
  }, [activeIndex]);

  const activeItem = disciplines[activeIndex];

  return (
    <section id="expertise" className={styles.section}>
      <div className={styles.container}>
        {/* Top row: HeroText left + description right */}
        <div className={styles.topRow}>
          <div className={styles.topLeft}>
            <HeroText
              as="h2"
              eyebrow="What We Execute"
              title={
                <>
                  Six Disciplines. One
                  <br />
                  Engineering Standard.
                </>
              }
              primaryLabel={null}
              className={styles.executeHeading}
            />
          </div>

          <div className={styles.topRight}>
            <p className={styles.topDescription}>
              AI and ML, data, platform, cloud, open source, and systems
              engineering. We bring the systems-level depth that
              mission-critical software requires.
            </p>
          </div>
        </div>

        {/* Bottom row (taller): auto-rotating tabs left + diagram image right */}
        <div className={styles.bottomRow}>
          <div className={styles.tabsColumn} role="tablist" aria-label="Engineering disciplines">
            {disciplines.map((item, index) => {
              const isActive = index === activeIndex;

              return (
                <div
                  key={item.id}
                  className={`${styles.tabItem} ${isActive ? styles.active : ""}`}
                >
                  <div className={styles.tabHeader}>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveIndex(index)}
                      className={styles.tabButton}
                    >
                      {isActive && (
                        <span className={styles.activeDot} aria-hidden="true" />
                      )}
                      <span className={styles.tabTitle}>{item.title}</span>
                    </button>

                    {isActive && (
                      <a
                        href={item.href}
                        className={styles.tabLink}
                        aria-label={`Explore ${item.title}`}
                      >
                        <FiArrowUpRight aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  {isActive && (
                    <div className={styles.tabDetails}>
                      <p className={styles.tabDescription}>
                        {item.description}
                      </p>

                      <div className={styles.progressTrack} aria-hidden="true">
                        <div
                          key={activeIndex}
                          className={styles.progressBar}
                          style={{ animationDuration: `${AUTO_SWITCH_MS}ms` }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className={styles.visualColumn}>
            <div className={styles.imageStage}>
              <div className={styles.imageFrame}>
                <img
                  key={activeItem.id}
                  src={activeItem.image}
                  alt={activeItem.imageAlt}
                  className={styles.diagramImage}
                />
              </div>

              <div className={styles.accentLines} aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Execute;
