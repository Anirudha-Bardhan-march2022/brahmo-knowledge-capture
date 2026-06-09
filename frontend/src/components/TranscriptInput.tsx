import { useState } from "react";
import { FaMicrophone, FaFileAlt, FaCheckCircle } from "react-icons/fa";
import { FaX } from "react-icons/fa6";

interface Props {
  doctor: string;
  setDoctor: (value: string) => void;

  patient: string;
  setPatient: (value: string) => void;

  transcript: string;
  setTranscript: (value: string) => void;

  onReview: () => void;
  onCancel: () => void;
}

export default function TranscriptInput({
  doctor,
  setDoctor,
  patient,
  setPatient,
  transcript,
  setTranscript,
  onReview,
  onCancel,
}: Props) {
  const [isRecording, setIsRecording] = useState(false);

  const startRecording = () => {
    const SpeechRecognitionConstructor =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognitionConstructor) {
      alert("Speech Recognition requires Chrome.");

      return;
    }

    const recognition = new SpeechRecognitionConstructor();

    recognition.lang = "en-IN";
    recognition.interimResults = false;
    recognition.continuous = false;

    setIsRecording(true);

    recognition.start();

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      const spokenText = event.results[0][0].transcript;

      // console.log("Speech Result:", spokenText);

      setTranscript(spokenText);

      setIsRecording(false);
    };

    recognition.onerror = () => {
      setIsRecording(false);
    };
  };

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center items-start py-10">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl border border-slate-200 p-8">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-slate-800">
            BRAHMO Capture — Voice Knowledge Extraction
          </h2>

          <div className="mt-6 grid md:grid-cols-2 gap-4">
            <div>
              <label className="font-semibold text-slate-700 block mb-2">
                Doctor
              </label>

              <select
                value={doctor}
                onChange={(e) => setDoctor(e.target.value)}
                className="w-full border rounded-lg p-3"
              >
                <option>Dr. Sharma (HOD, Medicine)</option>
                <option>Dr. Vikram (HOD, Ortho)</option>
                <option>Nurse Priya</option>
              </select>
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-2">
                Patient
              </label>

              <select
                value={patient}
                onChange={(e) => setPatient(e.target.value)}
                className="w-full border rounded-lg p-3"
              >
                <option>Mr. Ramaiah (68M)</option>
                <option>Aadhya (3.5F)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 mb-6">
          <button
            onClick={startRecording}
            className="flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700 transition"
          >
            <FaMicrophone />
            Record Voice Note
          </button>

          <div
            className="
    flex
    items-center
    gap-2
    bg-slate-100
    border
    border-slate-300
    text-slate-700
    px-5
    py-3
    rounded-lg
  "
          >
            <FaFileAlt />
            Paste Transcript
          </div>

          {isRecording && (
            <p className="text-red-600 font-semibold">🎤 Listening...</p>
          )}
        </div>

        {/* Transcript Section */}
        <div className="border-2 border-slate-200 rounded-xl p-5 bg-slate-50">
          <h2 className="font-bold text-slate-800 mb-3">
            TRANSCRIPT (review before extraction)
          </h2>

          <textarea
            rows={8}
            value={transcript}
            onChange={(e) => setTranscript(e.target.value)}
            className="w-full border rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Paste or dictate transcript here..."
          />

          <p className="mt-3 text-sm text-slate-500">
            Edit transcript if needed.
          </p>
        </div>

        {/* Warning */}
        <div className="mt-6 bg-yellow-50 border border-yellow-300 rounded-lg p-4">
          <p className="font-medium text-yellow-800">
            ⚠ Review transcript for accuracy before extraction.
          </p>

          <p className="text-sm text-yellow-700 mt-1">
            Medical terms may be transcribed incorrectly.
          </p>
        </div>

        {/* Footer Buttons */}
        <div className="mt-8 flex gap-4">
          <button
            onClick={onReview}
            disabled={!transcript.trim()}
            className={` flex items-center gap-2 transition
      px-6
      py-3
      rounded-lg
      font-medium
      text-white
      ${
        transcript.trim()
          ? "bg-blue-400 hover:bg-blue-600"
          : "bg-gray-400 cursor-not-allowed"
      }
    `}
          >
            <FaCheckCircle />
            Confirm & Extract Knowledge
          </button>
          <button
            onClick={onCancel}
            className="flex items-center gap-2 bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition font-medium"
          >
            <FaX />
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
