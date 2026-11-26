import { useState } from "react";
import type { Evidence } from "../types/evidence";

interface EvidenceCardProps {
  evidence: Evidence;
}

export default function EvidenceCard({ evidence }: EvidenceCardProps) {
  const [isExamined, setIsExamined] = useState(false);

  return (
    <article>
      <span>{evidence.type}</span>
      <h3>{evidence.title}</h3>
      <p>{evidence.description}</p>

      <button onClick={() => setIsExamined(true)} disabled={isExamined}>
        {isExamined ? "Examined" : "Examine Evidence"}
      </button>

      {isExamined && <p>{evidence.details}</p>}
    </article>
  );
}
