import { useEffect, useState } from "react";
import ConflictPanel from "./ConflictPanel";
import { dismissNode, mergeNode, saveNewNode } from "../lib/api";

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
  candidate: Candidate;
  hierarchyLevels: Hierarchy[];
}

export default function AutoCaptureCard({
  doctor,
  patient,
  candidate,
  hierarchyLevels,
}: Props) {
  const classification = candidate.conflict?.classification;

  const getLevelDisplay = () => {
    if (candidate.suggested_level === "patient") {
      const level = hierarchyLevels.find((h) => h.level_number === 12);

      return level ? `Patient L${level.level_number}` : "Patient";
    }

    if (candidate.suggested_level === "department") {
      const level = hierarchyLevels.find((h) => h.level_number === 3);
      const level1 = hierarchyLevels.find((h) => h.level_number === 5);
      const level2 = hierarchyLevels.find((h) => h.level_number === 8);
      const level3 = hierarchyLevels.find((h) => h.level_number === 10);

      if (level) {
        return `Department L${level.level_number}`;
      } else if (level1) {
        return `Department L${level1.level_number}`;
      } else if (level2) {
        return `Department L${level2.level_number}`;
      } else if (level3) {
        return `Department L${level3.level_number}`;
      }
      return "Department";
    }

    return "Hospital L1";
  };

  const autoConfirm = async () => {
    console.log("selected Doctor : ", doctor);

    const doctors = [
      {
        id: "U-SHARMA",
        name: "Dr. Sharma (HOD, Medicine)",
      },
      {
        id: "U-VIKRAM",
        name: "Dr. Vikram (HOD, Ortho)",
      },
      {
        id: "U-PRIYA",
        name: "Nurse Priya",
      },
    ];

    const doctorId = doctors.find((d) => d.name === doctor)?.id ?? "U-SHARMA";
    console.log("selected DoctorId : ", doctorId);

    const patientName = patient.includes("Ramaiah") ? "Ramaiah" : "Aadhya";
    console.log("selected Patient Name only : ", patientName);

    const result = await saveNewNode(candidate, patientName, doctorId);
    console.log("Auto Confirm Node -> ", result.data[0].id);
  };

  useEffect(() => {
    const run = async () => {
      if (classification === "NEW") await autoConfirm();
    };

    run();
  }, []);

  const [seconds, setSeconds] = useState(45);

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleMerge = async () => {
    console.log("selected Doctor : ", doctor);

    const doctors = [
      {
        id: "U-SHARMA",
        name: "Dr. Sharma (HOD, Medicine)",
      },
      {
        id: "U-VIKRAM",
        name: "Dr. Vikram (HOD, Ortho)",
      },
      {
        id: "U-PRIYA",
        name: "Nurse Priya",
      },
    ];

    const doctorId = doctors.find((d) => d.name === doctor)?.id ?? "U-SHARMA";
    console.log("selected DoctorId : ", doctorId);

    const patientName = patient.includes("Ramaiah") ? "Ramaiah" : "Aadhya";
    console.log("selected Patient Name only : ", patientName);

    const result = await mergeNode(candidate, doctorId);
    console.log(
      result
        ? "Merge Successfully for " + result.data[0].existing_node_id
        : "Merge Failed!!",
    );
  };

  const reasonDismiss = async () => {
    console.log("selected Doctor : ", doctor);

    const doctors = [
      {
        id: "U-SHARMA",
        name: "Dr. Sharma (HOD, Medicine)",
      },
      {
        id: "U-VIKRAM",
        name: "Dr. Vikram (HOD, Ortho)",
      },
      {
        id: "U-PRIYA",
        name: "Nurse Priya",
      },
    ];

    const doctorId = doctors.find((d) => d.name === doctor)?.id ?? "U-SHARMA";
    console.log("selected DoctorId : ", doctorId);

    const patientName = patient.includes("Ramaiah") ? "Ramaiah" : "Aadhya";
    console.log("selected Patient Name only : ", patientName);

    const reason = prompt("Reason for dismissal?");

    if (!reason) return;

    const result = await dismissNode(candidate, reason, doctorId);
    console.log(
      result
        ? "Dismiss candidate " + result.data[0].existing_node_id
        : "Dismiss Failed!!",
    );
  };

  return (
    <div className="border-2 border-green-500 bg-green-50 rounded-xl p-5 mb-5">
      <div className="font-bold text-green-700 mb-2">
        🟢 {candidate.type}
        {" | "}
        Conf: {candidate.confidence}
        {" | "}
        AUTO-CAPTURED ✅
      </div>

      <p className="italic mb-3">"{candidate.content}"</p>

      <div className="text-sm mb-3">
        Level: {getLevelDisplay()}
        {" | "}
        Dept: {candidate.department}
      </div>

      <ConflictPanel conflict={candidate.conflict} />

      {candidate.conflict?.classification !== "NEW" && (
        <>
          <div className="flex gap-4">
            <button
              onClick={handleMerge}
              className="
              bg-green-400
              text-white
              px-3
              py-2
              rounded
              hover:bg-green-600 
              transition 
              font-medium
            "
            >
              Merge with {candidate.conflict?.existing_node_id}
            </button>

            <button
              onClick={autoConfirm}
              className="
              bg-yellow-400
              text-white
              px-3
              py-2
              rounded
              hover:bg-yellow-600 
              transition 
              font-medium
            "
            >
              Keep Separate
            </button>

            <button
              onClick={reasonDismiss}
              disabled={seconds === 0}
              className={`px-3 py-2 rounded text-white transition font-medium
                            ${seconds === 0 ? "bg-gray-400 cursor-not-allowed" : "bg-red-400 hover:bg-red-600"}
                        `}
            >
              Undo Capture
            </button>
          </div>
          <div className="text-sm text-green-700">
            Auto-captured. {seconds} seconds to undo.
          </div>
        </>
      )}
    </div>
  );
}
