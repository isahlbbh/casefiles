import { MessageSquare, CheckCircle, UserRound } from "lucide-react";
import type { Suspect } from "../types/suspect";
import { useInvestigationStore } from "../store/investigationStore";
import styles from "./SuspectCard.module.css";
import { dialogues } from "../data/dialogues";
import { useState } from "react";
import InterrogationModal from "./InterrogationModal";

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

  const suspectDialogues = dialogues.filter(
    (dialogue) => dialogue.suspectId === suspect.id,
  );

  const initialDialogue = suspectDialogues[0];

  const [currentDialogue, setCurrentDialogue] = useState(initialDialogue);

  const [isInterrogationOpen, setIsInterrogationOpen] = useState(false);
  const handleChoice = (nextNodeId: string) => {
    const nextDialogue = suspectDialogues.find(
      (dialogue) => dialogue.id === nextNodeId,
    );

    if (nextDialogue) {
      setCurrentDialogue(nextDialogue);
    }
  };
  const handleFinish = () => {
    interrogateSuspect(suspect.id);
    setIsInterrogationOpen(false);
  };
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
          onClick={() => {
            if (initialDialogue) {
              setCurrentDialogue(initialDialogue);
              setIsInterrogationOpen(true);
            } else {
              interrogateSuspect(suspect.id);
            }
          }}
        >
          {isInterrogated ? (
            <CheckCircle size={16} />
          ) : (
            <MessageSquare size={16} />
          )}

          {isInterrogated ? "Interrogated" : "Interrogate"}
        </button>
        {isInterrogationOpen && currentDialogue && (
          <InterrogationModal
            suspect={suspect}
            dialogue={currentDialogue}
            onChoice={handleChoice}
            onClose={() => setIsInterrogationOpen(false)}
            onFinish={handleFinish}
          />
        )}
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
