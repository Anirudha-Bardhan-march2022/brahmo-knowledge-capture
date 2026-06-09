import { useState } from "react";
import TranscriptInput from "./components/TranscriptInput";
import TranscriptReview from "./components/TranscriptReview";

function App() {
  const [doctor, setDoctor] = useState("Dr. Sharma (HOD, Medicine)");

  const [patient, setPatient] = useState("Mr. Ramaiah (68M)");

  const [transcript, setTranscript] = useState(
    `Ramaiah gari ki molli noppi undi,
Ibuprofen adugutunnaru,
stent valla ivvaledu,
Paracetamol continue cheyandi,
Tramadol try cheddham,
dizziness monitor cheyali.`,
  );

  const [reviewMode, setReviewMode] = useState(false);

  return (
    <div>
      <TranscriptInput
        doctor={doctor}
        setDoctor={setDoctor}
        patient={patient}
        setPatient={setPatient}
        transcript={transcript}
        setTranscript={setTranscript}
        onReview={() => setReviewMode(true)}
        onCancel={() => setTranscript("")}
      />

      {reviewMode && (
        <TranscriptReview
          doctor={doctor}
          patient={patient}
          transcript={transcript}
        />
      )}
    </div>
  );
}

export default App;
