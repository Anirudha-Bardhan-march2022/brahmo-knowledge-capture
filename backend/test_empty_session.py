from backend.capture.extractor import extract_candidates

transcript = """
Ramaiah is doing well today.
No changes to medications.
Follow up in 2 weeks.
"""

result = extract_candidates(
    transcript=transcript,
    patient_name="Ramaiah",
    patient_context=[]
)

print(result)

print("\nCandidate Count: ", len(result))