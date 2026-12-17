import styles from "./MetricsBar.module.css";

const metrics = [
  { value: "25% to 82%", label: "Mismatches Caught Before Go-Live" },
  { value: "110 to 75 min", label: "Provisioning Time per Site" },
  { value: "47%", label: "Queries Resolved Without a Ticket" },
  { value: "4", label: "Products Launched 0→1" },
  { value: "Rs.24 Cr+", label: "ARR Built & Managed" },
];

// Duplicate for seamless marquee loop
const marqueeItems = [...metrics, ...metrics];

export default function MetricsBar() {
  return (
    <div className={styles.wrapper} id="work">
      <div className={styles.track}>
        <div className={styles.marquee}>
          {marqueeItems.map((m, i) => (
            <div className={styles.metric} key={i}>
              <span className={styles.value}>{m.value}</span>
              <span className={styles.label}>{m.label}</span>
              <span className={styles.divider} aria-hidden="true">|</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
