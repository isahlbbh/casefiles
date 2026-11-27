import type { Evidence } from "../types/evidence";
import styles from "./EvidenceModal.module.css";
import { createPortal } from "react-dom";
import { useEffect } from "react";

interface EvidenceModalProps {
  evidence: Evidence;
  onClose: () => void;
}

export default function EvidenceModal({
  evidence,
  onClose,
}: EvidenceModalProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);
  return createPortal(
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <button className={styles.close} onClick={onClose}>
          ✕
        </button>

        <h2>{evidence.title}</h2>
        <img src={evidence.image} alt={evidence.title} />
        <p>{evidence.description}</p>
        <p>{evidence.details}</p>
      </div>
    </div>,
    document.body,
  );
}
