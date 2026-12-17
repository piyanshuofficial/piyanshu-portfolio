import styles from "./Contact.module.css";
import { LINKEDIN_URL, EMAIL } from "@/config/links";

export default function Contact() {
  return (
    <section className={styles.section} id="contact">
      <div className={styles.container}>
        <p className={styles.label}>OPEN TO WORK</p>

        <div className={styles.content}>
          <p className={styles.para}>
            I'm a Senior Product Manager with 10+ years of experience, 7+ of them in
            product. I'm available immediately and open to remote product and
            delivery roles on AI agents and B2B platforms.
          </p>

          <p className={styles.para}>
            I specialize in complex, integration-heavy products, from discovery
            and API design to rollout and measuring results. If you need a PM who
            can talk to customers, go deep with engineers and get the product
            shipped, let's connect.
          </p>

          <div className={styles.ctaRow}>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.ctaPrimary}
            >
              Connect on LinkedIn
            </a>
            <a href={EMAIL} className={styles.ctaSecondary}>
              Send an Email
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
