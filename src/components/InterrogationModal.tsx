import type { DialogueNode, DialogueChoice } from "../types/dialogue";
import type { Suspect } from "../types/suspect";
import styles from "./InterrogationModal.module.css";
import { createPortal } from "react-dom";

interface InterrogationModalProps {
  suspect: Suspect;
  dialogue: DialogueNode;
  onChoice: (choice: DialogueChoice) => void;
  onClose: () => void;
  onFinish: () => void;
}

export default function InterrogationModal({
  suspect,
  dialogue,
  onChoice,
  onClose,
  onFinish,
}: InterrogationModalProps) {
  return createPortal(
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <header className={styles.header}>
          <div>
            <span>INTERROGATION SESSION</span>
            <h2>{suspect.name}</h2>
          </div>

          <button onClick={onClose}>✕</button>
        </header>

        <div className={styles.dialogue}>
          <span>RECORDED STATEMENT</span>
          <p>{dialogue.text}</p>
        </div>

        <div className={styles.choices}>
          {dialogue.choices.map((choice) => (
            <button key={choice.id} onClick={() => onChoice(choice)}>
              {choice.text}
            </button>
          ))}
          {dialogue.choices.length === 0 && (
            <button onClick={onFinish}>Finish Interrogation</button>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
