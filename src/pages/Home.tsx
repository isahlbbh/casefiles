import { Link } from "react-router-dom";
import styles from "./Home.module.css";

export default function Home() {
  return (
    <main className={styles.home}>
      <section className={styles.hero}>
        <div className={styles.content}>
          <span className={styles.label}>
            CONFIDENTIAL FILES / RESTRICTED ACCESS
          </span>

          <h1>
            Every secret
            <br />
            leaves a <span>trace.</span>
          </h1>

          <p>
            Uncover hidden evidence, interrogate suspects and connect the clues.
            The truth is waiting to be discovered.
          </p>

          <Link to="/cases" className={styles.button}>
            Start Investigation →
          </Link>

          <div className={styles.metadata}>
            <span>CLASSIFIED DATABASE</span>
            <span>EST. 2026</span>
          </div>
        </div>
      </section>
    </main>
  );
}
