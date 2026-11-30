import { useInvestigationStore } from "../store/investigationStore";
import styles from "./InvestigationProgress.module.css";

interface InvestigationProgressProps {
  suspectIds: string[];
  evidenceIds: string[];
}

export default function InvestigationProgress({
  suspectIds,
  evidenceIds,
}: InvestigationProgressProps) {
  const interrogatedSuspects = useInvestigationStore(
    (state) => state.interrogatedSuspects,
  );

  const examinedEvidences = useInvestigationStore(
    (state) => state.examinedEvidences,
  );

  const completedSuspects = suspectIds.filter((id) =>
    interrogatedSuspects.includes(id),
  ).length;

  const completedEvidences = evidenceIds.filter((id) =>
    examinedEvidences.includes(id),
  ).length;

  const total = suspectIds.length + evidenceIds.length;

  const completed = completedSuspects + completedEvidences;

  const progress = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <section className={styles.container}>
      <h2>Investigation Progress</h2>

      <p>{progress}%</p>
      <p>
        {completed} of {total} objectives completed
      </p>
      <div className={styles.progressBar}>
        <div
          className={styles.progressFill}
          style={{ width: `${progress}%` }}
        />
      </div>
    </section>
  );
}
