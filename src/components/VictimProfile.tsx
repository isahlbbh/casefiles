import type { Victim } from "../types/victim";

import styles from "./VictimProfile.module.css";

interface VictimProfileProps {
  victim: Victim;
}

export default function VictimProfile({ victim }: VictimProfileProps) {
  return (
    <section className={styles.container}>
      <div className={styles.portrait}>
        <img src={victim.image} alt={victim.name} />
        <span className={styles.status}>MISSING PERSON</span>
      </div>

      <div className={styles.content}>
        <span className={styles.label}>VICTIM DOSSIER / 001</span>
        <h2>{victim.name}</h2>

        <div className={styles.metadata}>
          <div>
            <span>AGE</span>
            <p>{victim.age} years</p>
          </div>

          <div>
            <span>OCCUPATION</span>
            <p>{victim.occupation}</p>
          </div>

          <div>
            <span>DISAPPEARANCE DATE</span>
            <p>{victim.disappearanceDate}</p>
          </div>

          <div>
            <span>LAST SEEN</span>
            <p>{victim.lastSeen}</p>
          </div>
        </div>

        <p className={styles.description}>{victim.description}</p>
      </div>
    </section>
  );
}
