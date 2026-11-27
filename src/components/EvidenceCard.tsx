import { Search, CheckCircle } from "lucide-react";
import type { Evidence } from "../types/evidence";
import { useInvestigationStore } from "../store/investigationStore";
import styles from "./EvidenceCard.module.css";
import { useState } from "react";
import EvidenceModal from "./EvidenceModal";

interface EvidenceCardProps {
  evidence: Evidence;
}

export default function EvidenceCard({ evidence }: EvidenceCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const isExamined = useInvestigationStore((state) =>
    state.examinedEvidences.includes(evidence.id),
  );

  const examineEvidence = useInvestigationStore(
    (state) => state.examineEvidence,
  );

  return (
    <article className={styles.card}>
      <div className={styles.preview}>
        <img src={evidence.image} alt={evidence.title} />

        <span className={styles.type}>{evidence.type}</span>
      </div>

      <div className={styles.content}>
        <span className={styles.label}>
          EVIDENCE / {evidence.id.toUpperCase()}
        </span>

        <h3>{evidence.title}</h3>

        <p>{evidence.description}</p>

        <button
          className={styles.button}
          onClick={() => {
            if (!isExamined) {
              examineEvidence(evidence.id);
            }

            setIsModalOpen(true);
          }}
        >
          {isExamined ? <CheckCircle size={16} /> : <Search size={16} />}
          {isExamined ? "Examined" : "Examine Evidence"}
        </button>

        {isExamined && (
          <div className={styles.findings}>
            <h4>INVESTIGATION FINDINGS</h4>
            <p>{evidence.details}</p>
          </div>
        )}
      </div>
      {isModalOpen && (
        <EvidenceModal
          evidence={evidence}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </article>
  );
}
