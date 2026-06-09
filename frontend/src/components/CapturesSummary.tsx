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

interface Props {
  candidates: Candidate[];
}

export default function CapturesSummary({ candidates }: Props) {
  const autoCaptured = candidates.filter((c) => c.tier === "HIGH").length;
  const reviewRequired = candidates.filter((c) => c.tier === "MEDIUM").length;
  const needsInput = candidates.filter((c) => c.tier === "LOW").length;

  const conflicts = candidates.filter((c) => c.conflict?.similarity >= 0.7);

  const conflictCounts = conflicts.reduce(
    (acc, candidate) => {
      const classification = candidate.conflict?.classification;

      if (classification && classification !== "NEW") {
        acc[classification] = (acc[classification] || 0) + 1;
      }

      return acc;
    },
    {} as Record<string, number>,
  );

  const conflictSummary = Object.entries(conflictCounts)
    .map(([type, count]) => `${count} ${type}`)
    .join(", ");

  return (
    <div
      className="
      mt-8
      bg-slate-100
      rounded-xl
      p-5
      border
    "
    >
      <div className="font-semibold">
        Summary: {autoCaptured} auto-captured
        {" | "}
        {reviewRequired} need review
        {" | "}
        {needsInput} needs input
      </div>

      <div className="mt-2">
        Conflicts: {conflicts.length} found{" "}
        {conflictSummary && (
          <>
            {" ("}
            {conflictSummary}
            {")"}
          </>
        )}
      </div>
    </div>
  );
}
