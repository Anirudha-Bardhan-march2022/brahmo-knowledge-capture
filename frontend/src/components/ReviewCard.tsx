import { useState } from "react";
import { dismissNode, mergeNode, saveNewNode } from "../lib/api";
import ConflictPanel from "./ConflictPanel";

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

export default function ReviewCard({
  doctor,
  patient,
  candidate,
  hierarchyLevels,
}: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedContent, setEditedContent] = useState(candidate.content);

  if (
    candidate.conflict?.classification === "UPDATE" ||
    candidate.conflict?.classification === "DUPLICATE"
  )
    setIsEditing(true);

  const updatedCandidate = {
    ...candidate,
    content: isEditing ? editedContent : candidate.content,
  };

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

  const newConfirm = async () => {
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

    const result = await saveNewNode(updatedCandidate, patientName, doctorId);
    console.log("Confirm Node -> ", result.data[0].id);
  };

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

    const result = await mergeNode(updatedCandidate, doctorId);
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
    <div className="border-2 border-yellow-500 bg-yellow-50 rounded-xl p-5 mb-5">
      <div className="font-bold text-yellow-700 mb-2">
        🟡 {candidate.type}
        {" | "}
        Conf: {candidate.confidence}
        {" | "}
        NEEDS REVIEW
      </div>

      {isEditing ? (
        <>
          <textarea
            value={editedContent}
            onChange={(e) => setEditedContent(e.target.value)}
            className="w-full border p-2"
          />
        </>
      ) : (
        <>
          <p className="italic mb-3">"{candidate.content}"</p>
        </>
      )}

      <div className="text-sm mb-3">
        Level: {getLevelDisplay()}
        {" | "}
        Dept: {candidate.department}
      </div>

      <ConflictPanel conflict={candidate.conflict} />

      {candidate.conflict?.classification === "NEW" && (
        <>
          <div className="flex gap-2">
            <button
              onClick={newConfirm}
              className="bg-green-400  hover:bg-green-600 text-white px-4 py-2 rounded transition font-medium"
            >
              Confirm
            </button>

            <button
              onClick={() => setIsEditing(true)}
              className="bg-blue-400 hover:bg-blue-600 text-white px-4 py-2 rounded transition font-medium"
            >
              Edit
            </button>

            <button
              onClick={reasonDismiss}
              className="bg-red-400 hover:bg-red-600 text-white px-4 py-2 rounded transition font-medium"
            >
              Dismiss
            </button>
          </div>
        </>
      )}

      {candidate.conflict?.classification === "UPDATE" && (
        <>
          <div className="flex gap-2">
            <button
              onClick={handleMerge}
              className="bg-green-400  hover:bg-green-600 text-white px-4 py-2 rounded transition font-medium"
            >
              Update Existing
            </button>

            <button
              onClick={newConfirm}
              className="bg-blue-400 hover:bg-blue-600 text-white px-4 py-2 rounded transition font-medium"
            >
              Keep Both
            </button>

            <button
              onClick={reasonDismiss}
              className="bg-red-400 hover:bg-red-600 text-white px-4 py-2 rounded transition font-medium"
            >
              Dismiss
            </button>
          </div>
        </>
      )}

      {candidate.conflict?.classification === "DUPLICATE" && (
        <>
          <div className="flex gap-2">
            <button
              onClick={handleMerge}
              className="bg-green-400  hover:bg-green-600 text-white px-4 py-2 rounded transition font-medium"
            >
              Merge
            </button>

            <button
              onClick={reasonDismiss}
              className="bg-blue-400 hover:bg-blue-600 text-white px-4 py-2 rounded transition font-medium"
            >
              Keep Existing
            </button>

            <button
              onClick={reasonDismiss}
              className="bg-red-400 hover:bg-red-600 text-white px-4 py-2 rounded transition font-medium"
            >
              Dismiss
            </button>
          </div>
        </>
      )}

      {candidate.conflict?.classification === "COEXIST" && (
        <>
          <div className="flex gap-2">
            <button
              onClick={newConfirm}
              className="bg-blue-400 hover:bg-blue-600 text-white px-4 py-2 rounded transition font-medium"
            >
              Keep Both
            </button>

            <button
              onClick={reasonDismiss}
              className="bg-red-400 hover:bg-red-600 text-white px-4 py-2 rounded transition font-medium"
            >
              Dismiss
            </button>
          </div>
        </>
      )}
    </div>
  );
}
