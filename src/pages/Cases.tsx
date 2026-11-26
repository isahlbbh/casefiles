import { cases } from "../data/cases";
import CaseCard from "../components/CaseCard";
import styles from "./Cases.module.css";

export default function Cases() {
  return (
    <main className={styles.container}>
      <div className={styles.heading}>
        <span className={styles.label}>CLASSIFIED DATABASE / 001</span>

        <h1>Case Archives</h1>

        <p>
          Every case holds a secret. Choose an investigation and uncover the
          truth.
        </p>
      </div>

      <div className={styles.toolbar}>
        <span>AVAILABLE INVESTIGATIONS</span>
        <span>{cases.length} CASE FILE(S)</span>
      </div>

      <section className={styles.grid}>
        {cases.map((item) => (
          <CaseCard key={item.id} item={item} />
        ))}
      </section>
    </main>
  );
}
