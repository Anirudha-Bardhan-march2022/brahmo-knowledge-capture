import axios from "axios";

const API_BASE_URL = "http://127.0.0.1:8000";

export const extractKnowledge = async (
  transcript: string,
  patientName: string,
) => {
  const response = await axios.post(`${API_BASE_URL}/extract`, {
    transcript,
    patient_name: patientName,
    patient_context: [],
  });

  return response.data;
};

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

export const saveNewNode = async (
  candidate: Candidate,
  patientName: string,
  doctor: string,
) => {
  return axios.post(`${API_BASE_URL}/confirm`, {
    candidate,
    patient_name: patientName,
    actor_id: doctor,
  });
};

export const mergeNode = async (candidate: Candidate, doctor: string) => {
  return axios.post(`${API_BASE_URL}/merge`, {
    existing_node_id: candidate.conflict?.existing_node_id,
    new_content: candidate.content,
    actor_id: doctor,
  });
};

export const dismissNode = async (
  candidate: Candidate,
  reason: string,
  doctor: string,
) => {
  return axios.post(`${API_BASE_URL}/dismiss`, {
    candidate_id: candidate.conflict?.existing_node_id,
    reason,
    actor_id: doctor,
  });
};
