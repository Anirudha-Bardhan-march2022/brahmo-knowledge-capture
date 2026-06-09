import { useEffect, useState } from "react";
import { extractKnowledge } from "../lib/api";
import { supabase } from "../lib/supabase";
import ExtractionResults from "./ExtractionResults";

interface Props {
  doctor: string;
  patient: string;
  transcript: string;
}

export default function TranscriptReview({
  doctor,
  patient,
  transcript,
}: Props) {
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

  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [showResults, setShowResults] = useState(false);

  interface Hierarchy {
    id: string;
    level_number: number;
    level_name: string;
  }

  const [hierarchyLevels, setHierarchyLevels] = useState<Hierarchy[]>([]);

  useEffect(() => {
    const loadResults = async () => {
      console.log("selected Patient : ", patient);

      const patientName = patient.includes("Ramaiah") ? "Ramaiah" : "Aadhya";
      const result = await extractKnowledge(transcript, patientName);

      setCandidates(result);

      setShowResults(true);
    };

    loadResults();
  }, []);

  useEffect(() => {
    const loadHierarchy = async () => {
      const { data } = await supabase
        .from("hierarchy_levels")
        .select("*")
        .order("level_number");

      setHierarchyLevels(data || []);
    };

    loadHierarchy();
  }, []);

  return (
    <div>
      {showResults && (
        <>
          <p className="text-green-400 font-semibold">Review Confirm...</p>

          <ExtractionResults
            doctor={doctor}
            patient={patient}
            candidates={candidates}
            hierarchyLevels={hierarchyLevels}
          />
        </>
      )}
    </div>
  );
}
