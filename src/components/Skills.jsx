import styles from "./Skills.module.css";

const productSkills = [
  "Product Discovery & Requirements",
  "AI Guardrails & Human Approval",
  "Functional Requirements Specification",
  "Rapid Prototyping",
  "Cross-functional Delivery Leadership",
  "Rollout & Success Metrics",
  "Platform & API Product Management",
  "Integration-Heavy Systems",
  "0 to 1 Product Launches",
  "RBAC & Permission System Design",
  "Data & Reporting Infrastructure",
  "Vendor Evaluation & Contract Negotiation",
];

const technicalTools = [
  "Claude Code (prototyping)",
  "Cursor (prototyping)",
  "REST API Design & Documentation",
  "Jira / Confluence",
  "SQL (working knowledge)",
  "Figma",
  "React / JavaScript (specification & direction)",
];

export default function Skills() {
  return (
    <section className={styles.skills}>
      <div className={styles.container}>
        <p className={styles.label}>CRAFT</p>

        <div className={styles.columns}>
          <div className={styles.col}>
            <h3 className={styles.colTitle}>Product Skills</h3>
            <ul className={styles.list}>
              {productSkills.map((skill, i) => (
                <li className={styles.item} key={i}>
                  <span className={styles.bullet}>▸</span>
                  {skill}
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.col}>
            <h3 className={styles.colTitle}>Technical & Tools</h3>
            <ul className={styles.list}>
              {technicalTools.map((tool, i) => (
                <li className={styles.item} key={i}>
                  <span className={styles.bullet}>▸</span>
                  {tool}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className={styles.note}>
          // I write specs engineers can build from, design APIs before a line of code is
          written, and prototype with Claude Code and Cursor.
        </p>
      </div>
    </section>
  );
}
