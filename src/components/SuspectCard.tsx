import { MessageSquare, CheckCircle, UserRound } from "lucide-react";
import type { Suspect } from "../types/suspect";
import { useInvestigationStore } from "../store/investigationStore";
import styles from "./SuspectCard.module.css";

interface SuspectCardProps {
  suspect: Suspect;
}

export default function SuspectCard({ suspect }: SuspectCardProps) {
  const isInterrogated = useInvestigationStore((state) =>
    state.interrogatedSuspects.includes(suspect.id),
  );

  const interrogateSuspect = useInvestigationStore(
    (state) => state.interrogateSuspect,
  );

  return (
    <article className={styles.card}>
      <div className={styles.portrait}>
        {suspect.image ? (
          <img src={suspect.image} alt={suspect.name} />
        ) : (
          <UserRound size={64} />
        )}

        <span className={styles.status}>
          {isInterrogated ? "INTERROGATED" : "PERSON OF INTEREST"}
        </span>
      </div>

      <div className={styles.content}>
        <span className={styles.label}>SUSPECT PROFILE</span>

        <h3>{suspect.name}</h3>

        <div className={styles.metadata}>
          {suspect.age} YEARS · {suspect.occupation}
        </div>

        <p>{suspect.description}</p>

        <button
          className={styles.button}
          disabled={isInterrogated}
          onClick={() => interrogateSuspect(suspect.id)}
        >
          {isInterrogated ? (
            <CheckCircle size={16} />
          ) : (
            <MessageSquare size={16} />
          )}

          {isInterrogated ? "Interrogated" : "Interrogate"}
        </button>

        {isInterrogated && (
          <div className={styles.alibi}>
            <h4>RECORDED STATEMENT</h4>
            <p>{suspect.alibi}</p>
          </div>
        )}
      </div>
    </article>
  );
}
