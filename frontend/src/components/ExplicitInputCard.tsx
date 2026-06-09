import { useState } from "react";
import { dismissNode, saveNewNode } from "../lib/api";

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

export default function ExplicitInputCard({
  doctor,
  patient,
  candidate,
  hierarchyLevels,
}: Props) {
  const [content, setContent] = useState(candidate.content);
  const [selectedType, setSelectedType] = useState(candidate.type);
  const [selectedHierarchyLevel, setSelectedHierarchyLevel] = useState(
    hierarchyLevels[0]?.id ?? "",
  );

  const levelName = hierarchyLevels.find(
    (level) => level.id === selectedHierarchyLevel,
  )?.level_name;

  const suggestedLevel = levelName?.startsWith("Patient")
    ? "patient"
    : levelName?.startsWith("Department")
      ? "department"
      : "hospital";

  console.log("Suggested level: ", suggestedLevel);

  const updatedCandidate = {
    ...candidate,
    type: selectedType,
    content: content,
    suggested_level: suggestedLevel,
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
    <div className="border-2 border-red-500 bg-red-50 rounded-xl p-5 mb-5">
      <div className="font-bold text-red-700 mb-3">
        🔴 {candidate.type}
        {" | "}
        Conf: {candidate.confidence}
        {" | "}
        NEEDS YOUR INPUT
      </div>

      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="w-full border rounded p-3 mb-3"
        rows={4}
      />

      <div className="flex gap-4">
        <div>
          <label className="block text-sm font-semibold">Type:</label>
          <div className="flex gap-3 mb-3">
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="border rounded p-2"
            >
              <option value="FACT">FACT</option>
              <option value="DECISION">DECISION</option>
              <option value="CONSTRAINT">CONSTRAINT</option>
              <option value="ANTI_PATTERN">ANTI_PATTERN</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold">Level:</label>
            <div className="flex gap-3 mb-3">
              <select
                value={selectedHierarchyLevel}
                onChange={(e) => setSelectedHierarchyLevel(e.target.value)}
                className="border rounded p-2"
              >
                {hierarchyLevels.map((level) => (
                  <option key={level.id} value={level.id}>
                    {level.level_name} L{level.level_number}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={newConfirm}
          className="bg-green-400  hover:bg-green-600 text-white px-4 py-2 rounded transition font-medium"
        >
          Save as Node
        </button>

        <button
          onClick={reasonDismiss}
          className="bg-red-400 hover:bg-red-600 text-white px-4 py-2 rounded transition font-medium"
        >
          Dismiss
        </button>
      </div>
    </div>
  );
}
