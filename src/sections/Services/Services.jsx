import HeroText from "../../components/HeroText/HeroText";
import Accordion from "../../components/Accordion/Accordion";
import Button from "../../components/Button/Button";
import styles from "./Services.module.css";

const serviceItems = [
  {
    id: "ai-innovation",
    title: "AI innovation services",
    description:
      "Production-ready AI systems, custom LLM workflows, and intelligent agents engineered to deliver measurable business impact at scale.",
    href: "#services-ai-innovation",
  },
  {
    id: "legacy-modernization",
    title: "Legacy modernization",
    description:
      "Enterprise-grade AI systems, automation and platform engineering built for operationally complex environments.",
    href: "#services-legacy-modernization",
  },
  {
    id: "data-ai-platforms",
    title: "Data & AI platforms",
    description:
      "Unified data pipelines, feature stores, and scalable ML infrastructure designed for real-time analytics and governance.",
    href: "#services-data-ai-platforms",
  },
  {
    id: "ai-workshops-advisory",
    title: "AI workshops & advisory",
    description:
      "Strategic architecture reviews, executive alignment sessions, and hands-on technical roadmaps tailored to your organization.",
    href: "#services-ai-workshops-advisory",
  },
  {
    id: "workflow-automation",
    title: "Workflow automation",
    description:
      "End-to-end orchestration of critical business processes combining reliable engineering with human-in-the-loop AI automation.",
    href: "#services-workflow-automation",
  },
  {
    id: "mission-critical-eng",
    title: "Mission-critical eng",
    description:
      "High-availability distributed systems built for strict security, compliance, and uptime requirements across global teams.",
    href: "#services-mission-critical-eng",
  },
];

const Services = () => {
  return (
    <section id="service" className={styles.section}>
      <div className={styles.container}>
        {/* Top row: empty left cell + HeroText right cell */}
        <div className={styles.topLeft} aria-hidden="true" />

        <div className={styles.topRight}>
          <HeroText
            as="h2"
            eyebrow="Services"
            title="From Pilot To Production."
            description="AI and ML, data, platform, cloud, open source, and systems engineering. We bring the systems-level depth that mission-critical software requires."
            primaryLabel={null}
            className={styles.servicesHeading}
          />
        </div>

        {/* Bottom row (taller): static image left + Accordion & CTA right */}
        <div className={styles.bottomLeft}>
          <img
            src="/imgs/services.png"
            alt="Layered abstract blue surfaces representing engineering depth"
            className={styles.serviceImage}
          />
        </div>

        <div className={styles.bottomRight}>
          <Accordion items={serviceItems} defaultOpenIndex={0} />

          <div className={styles.ctaWrap}>
            <Button variant="blue" href="#all-services">
              View All Services
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
