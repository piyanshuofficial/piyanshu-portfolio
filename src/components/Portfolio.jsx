import PortfolioCard from "./PortfolioCard";
import styles from "./Portfolio.module.css";
import { SPECTRAONE_URL, SELFCARE_URL, LOGIN_TESTER_URL } from "@/config/links";

const cards = [
  {
    tag: "AI Agent | Human Approval",
    title: "Site Provisioning Validation Agent (2026)",
    description:
      "An AI agent, built by our engineering team, that checks new customer sites before go-live and scores them Pass, Warn or Fail, with human approval. I owned discovery, requirements, guardrails, rollout and metrics. In the first three months, mismatches caught before go-live rose from 25% to 82%, and provisioning time fell from 110 to 75 minutes per site.",
    stats: [
      "25% to 82% caught early",
      "110 to 75 minutes per site",
      "Pass, Warn or Fail scoring",
    ],
  },
  {
    tag: "AI Assistant | LLM | Support",
    title: "Spectra Genie (2026)",
    description:
      "A support assistant built on Claude that answers from product documents and FAQs. It resolves 47% of customer queries without a ticket.",
    stats: [
      "47% resolved without a ticket",
      "Built on Claude",
    ],
  },
  {
    tag: "B2B Platform | APIs | RBAC",
    title: "SpectraOne: Enterprise WiFi Management Portal",
    description:
      "Customer portal I took from discovery to launch. Live since March 2026 with about 40 enterprise customers across 200 sites. Within three months, service requests fell 10% and 27% of user, device and guest changes moved to self-service. I wrote the 13,000+ line specification, covering 70+ API endpoints, 11 roles and 34 reports.",
    stats: [
      "13,000+ line specification",
      "70+ API endpoints",
      "11 roles",
      "34 reports",
    ],
    href: SPECTRAONE_URL,
  },
  {
    tag: "Customer Portal | Self-Service | UX",
    title: "Spectra WiFi Self-Care Portal",
    description:
      "A customer-facing self-service portal that allowed end users to manage their WiFi plans, view usage, raise support requests, and manage their devices without operator intervention. Designed to reduce support load while improving user experience across PG, hotel, and enterprise segments.",
    stats: [
      "Self-serve plan management",
      "Real-time usage visibility",
      "Multi-segment support",
      "Mobile-first design",
    ],
    href: SELFCARE_URL,
  },
  {
    tag: "Developer Tool | Authentication | Testing",
    title: "WiFi Captive Portal Login Tester",
    description:
      "A developer and QA tool for testing WiFi captive portal login flows across multiple authentication methods. Built to validate authentication UX without needing live network infrastructure.",
    stats: [
      "Zero live network dependency",
      "QA and demo-ready",
    ],
    href: LOGIN_TESTER_URL,
  },
];

export default function Portfolio() {
  return (
    <section className={styles.portfolio} id="portfolio">
      <div className={styles.container}>
        <p className={styles.label}>SELECTED WORK</p>

        <div className={styles.grid}>
          {cards.map((card, i) => (
            <PortfolioCard key={i} {...card} />
          ))}
        </div>
      </div>
    </section>
  );
}
