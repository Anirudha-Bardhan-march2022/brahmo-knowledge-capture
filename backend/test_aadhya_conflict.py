from backend.capture.conflict_detector import detect_conflict

print("=== AADHYA ALLERGY ===")

result = detect_conflict(
    "Aadhya has a confirmed allergy to penicillin, with a history of anaphylaxis at 18 months."
)

print(result)

print("\n=== AADHYA INFECTION HISTORY ===")

result = detect_conflict(
    "This is Aadhya's 5th ear infection this year."
)

print(result)