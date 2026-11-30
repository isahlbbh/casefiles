import { Link, useParams } from "react-router-dom";
import { Users, Fingerprint, FolderOpen, ArrowLeft } from "lucide-react";
import { cases } from "../data/cases";
import { suspects } from "../data/suspects";
import { evidences } from "../data/evidences";
import SuspectCard from "../components/SuspectCard";
import EvidenceCard from "../components/EvidenceCard";
import styles from "./CaseDetails.module.css";
import InvestigationProgress from "../components/InvestigationProgress";
import { victims } from "../data/victims";
import VictimProfile from "../components/VictimProfile";

export default function CaseDetails() {
  const { id } = useParams();

  const selectedCase = cases.find((item) => item.id === id);

  const caseVictim = victims.find((victim) => victim.caseId === id);

  const caseSuspects = suspects.filter((suspect) => suspect.caseId === id);

  const caseEvidences = evidences.filter((evidence) => evidence.caseId === id);

  if (!selectedCase) {
    return <h1>Case not found</h1>;
  }

  return (
    <main className={styles.container}>
      <Link to="/cases" className={styles.back}>
        <ArrowLeft size={16} />
        Back to Case Archives
      </Link>

      <div className={styles.heading}>
        <span className={styles.label}>CONFIDENTIAL INVESTIGATION</span>

        <h1>{selectedCase.title}</h1>
        <p>{selectedCase.description}</p>

        <div className={styles.metadata}>
          <span>{selectedCase.location}</span>
          <span>{selectedCase.difficulty} difficulty</span>
        </div>
      </div>

      <div className={styles.stats}>
        <div className={styles.stat}>
          <Users size={24} />
          <strong>{caseSuspects.length}</strong>
          <span>Suspects</span>
        </div>

        <div className={styles.stat}>
          <Fingerprint size={24} />
          <strong>{caseEvidences.length}</strong>
          <span>Evidence Files</span>
        </div>

        <div className={styles.stat}>
          <FolderOpen size={24} />
          <strong>Active</strong>
          <span>Case Status</span>
        </div>
      </div>
      <InvestigationProgress
        suspectIds={caseSuspects.map((suspect) => suspect.id)}
        evidenceIds={caseEvidences.map((evidence) => evidence.id)}
      />
      {caseVictim && <VictimProfile victim={caseVictim} />}

      <section className={styles.section}>
        <div className={styles.sectionHeading}>
          <h2>Suspect Profiles</h2>
          <span>PERSONS OF INTEREST</span>
        </div>

        <div className={styles.grid}>
          {caseSuspects.map((suspect) => (
            <SuspectCard key={suspect.id} suspect={suspect} />
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeading}>
          <h2>Evidence Files</h2>
          <span>COLLECTED MATERIAL</span>
        </div>

        <div className={styles.grid}>
          {caseEvidences.map((evidence) => (
            <EvidenceCard key={evidence.id} evidence={evidence} />
          ))}
        </div>
      </section>
    </main>
  );
}
