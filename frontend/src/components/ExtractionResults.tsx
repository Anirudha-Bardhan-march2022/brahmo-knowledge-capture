import AutoCaptureCard from "./AutoCaptureCard";
import CapturesSummary from "./CapturesSummary";
import ExplicitInputCard from "./ExplicitInputCard";
import ReviewCard from "./ReviewCard";

interface Conflict {
  classification: string;
  similarity: number;
  existing_node_id: string | null;
  existing_title: string | null;
}

interface Candidate {
  type: string;
  title: string;
  content: string;

  importance: number;
  confidence: number;

  suggested_level: string;
  department: string | null;
  rationale: string;
  tier: string;

  conflict: Conflict;
}

interface Hierarchy {
  id: string;
  level_number: number;
  level_name: string;
}

interface Props {
  doctor: string;
  patient: string;
  candidates: Candidate[];
  hierarchyLevels: Hierarchy[];
}

export default function ExtractionResults({
  doctor,
  patient,
  candidates,
  hierarchyLevels,
}: Props) {
  const highCandidates = candidates.filter((c) => c.tier === "HIGH");
  const mediumCandidates = candidates.filter((c) => c.tier === "MEDIUM");
  const lowCandidates = candidates.filter((c) => c.tier === "LOW");

  return (
    <div className="mb-8">
      <h2 className="text-3xl font-bold text-slate-800">
        EXTRACTED KNOWLEDGE — {candidates.length} Candidates Found
      </h2>
      {highCandidates.length > 0 && (
        <div className="mb-8">
          <div
            className="
        bg-green-700
        text-white
        px-4
        py-3
        rounded-t-xl
        font-bold
      "
          >
            AUTO-CAPTURED (confidence &gt; 0.85)
          </div>

          <div
            className="
        border
        border-green-700
        rounded-b-xl
        p-4
      "
          >
            {highCandidates.map((candidate, index) => (
              <AutoCaptureCard
                doctor={doctor}
                patient={patient}
                key={index}
                candidate={candidate}
                hierarchyLevels={hierarchyLevels}
              />
            ))}
          </div>
        </div>
      )}

      {mediumCandidates.length > 0 && (
        <div className="mb-8">
          <div
            className="
        bg-yellow-600
        text-white
        px-4
        py-3
        rounded-t-xl
        font-bold
      "
          >
            REVIEW REQUIRED (confidence 0.60 - 0.85)
          </div>

          <div
            className="
        border
        border-yellow-600
        rounded-b-xl
        p-4
      "
          >
            {mediumCandidates.map((candidate, index) => (
              <ReviewCard
                doctor={doctor}
                patient={patient}
                key={index}
                candidate={candidate}
                hierarchyLevels={hierarchyLevels}
              />
            ))}
          </div>
        </div>
      )}

      {lowCandidates.length > 0 && (
        <div>
          <div
            className="
        bg-red-600
        text-white
        px-4
        py-3
        rounded-t-xl
        font-bold
      "
          >
            EXPLICIT INPUT REQUIRED (confidence &lt; 0.60)
          </div>

          <div
            className="
        border
        border-red-600
        rounded-b-xl
        p-4
      "
          >
            {lowCandidates.map((candidate, index) => (
              <ExplicitInputCard
                doctor={doctor}
                patient={patient}
                key={index}
                candidate={candidate}
                hierarchyLevels={hierarchyLevels}
              />
            ))}
          </div>
        </div>
      )}

      <CapturesSummary candidates={candidates} />
    </div>
  );
}
