import { Link } from "react-router-dom";
import type { Case } from "../types/case";
import styles from "./CaseCard.module.css";

interface CaseCardProps {
  item: Case;
}

export default function CaseCard({ item }: CaseCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.cover}>
        <img
          src={item.image || "/images/blackwood-forest.png"}
          alt={item.title}
        />

        <span className={styles.status}>
          {item.isLocked ? "CLASSIFIED" : "OPEN CASE"}
        </span>
      </div>

      <div className={styles.content}>
        <span className={styles.location}>{item.location}</span>

        <h2>{item.title}</h2>

        <p>{item.description}</p>

        <div className={styles.info}>
          <span>DIFFICULTY</span>

          <span className={styles[item.difficulty]}>{item.difficulty}</span>
        </div>

        {item.isLocked ? (
          <button className={styles.locked} disabled>
            Access Restricted
          </button>
        ) : (
          <Link to={`/cases/${item.id}`} className={styles.button}>
            Open Case File →
          </Link>
        )}
      </div>
    </article>
  );
}
