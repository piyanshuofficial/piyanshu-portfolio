import styles from "./PortfolioCard.module.css";

export default function PortfolioCard({ tag, title, description, stats, href }) {
  // Projects without a demo render as a plain card, not a link
  const Card = href ? "a" : "div";
  const linkProps = href
    ? { href, target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <Card
      {...linkProps}
      className={href ? styles.card : `${styles.card} ${styles.noLink}`}
    >
      <div className={styles.top}>
        <span className={styles.tag}>{tag}</span>
      </div>

      <div className={styles.body}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
      </div>

      <div className={styles.stats}>
        {stats.map((stat, i) => (
          <span className={styles.stat} key={i}>
            {stat}
          </span>
        ))}
      </div>

      {href && (
        <div className={styles.footer}>
          <span className={styles.demoNote}>
            UI prototype with sample data, not the production product
          </span>
          <span className={styles.viewLink}>
            View Prototype <span className={styles.arrow}>→</span>
          </span>
        </div>
      )}
    </Card>
  );
}
