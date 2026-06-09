interface Conflict {
  classification: string;
  similarity: number;
  existing_node_id: string | null;
  existing_title: string | null;
}

interface Props {
  conflict: Conflict;
}

export default function ConflictPanel({ conflict }: Props) {
  const classification = conflict?.classification;

  if (classification === "NEW") {
    return (
      <div className="mb-4 text-green-700">
        ✅ No conflicts found — NEW node
      </div>
    );
  }

  return (
    <div className="mb-4">
      <p className="font-medium text-orange-700">
        ⚠️ CONFLICT: {(conflict.similarity * 100).toFixed(0)}% similar to{" "}
        {conflict.existing_node_id}
      </p>
    </div>
  );
}
