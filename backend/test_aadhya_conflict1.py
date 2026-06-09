from backend.capture.conflict_detector import detect_conflict

result = detect_conflict(
    "Mother requesting amoxicillin despite documented penicillin allergy."
)

print(result)