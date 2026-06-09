from backend.capture.extractor import extract_candidates

transcript = """
Patient Aadhya, 3.5 years old, penicillin allergy confirmed — anaphylaxis at 18 months. Mother requesting amoxicillin for ear infection. Prescribed azithromycin instead. Remind ALL doctors about the allergy..
"""

patient_context = []

result = extract_candidates(
    transcript=transcript,
    patient_name="Aadhya",
    patient_context=patient_context
)

print(result)

for candidate in result:
    print("\n----------------")
    print("Type: ", candidate["type"])
    print("Title: ", candidate["title"])
    print("Confidence: ", candidate["confidence"])