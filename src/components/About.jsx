import styles from "./About.module.css";

export default function About() {
  return (
    <section className={styles.about} id="about">
      <div className={styles.container}>
        <p className={styles.label}>ABOUT ME</p>

        <div className={styles.columns}>
          {/* Left: pull quote */}
          <div className={styles.quoteCol}>
            <blockquote className={styles.pullQuote}>
              "I don't just write specs. I prototype them."
            </blockquote>
          </div>

          {/* Right: narrative paragraphs */}
          <div className={styles.textCol}>
            <p className={styles.para}>
              I have 10+ years of experience, 7+ of them in product. From May 2018 to November 2026 I worked at Spectra, a B2B managed connectivity company. I joined as an enterprise account manager, moved into product within a year, and owned the company's primary revenue product (500+ sites, Rs.18 Cr+ ARR) while launching four new product lines from scratch.
            </p>

            <p className={styles.para}>
              In 2026 I owned discovery, requirements, guardrails, rollout and metrics for an AI agent that checked new customer sites before go-live, with human approval. I also took SpectraOne, the company's customer portal, from discovery to launch, and wrote its 13,000+ line specification before a single line of code was written.
            </p>

            <p className={styles.para}>
              I work between customers, engineering and leadership. I start with the business problem, turn it into requirements engineers can build from, and use Claude Code and Cursor to prototype ideas. I've written API specifications, negotiated vendor contracts at the clause level, built financial models for AOP cycles, and designed training programs for 50-person sales teams, often for the same product.
            </p>

            <p className={styles.para}>
              Next, I want to work on AI agents that do real work inside business workflows. The questions that interest me most are what an agent should be allowed to do, where a person must approve, and what happens when the output is wrong.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
