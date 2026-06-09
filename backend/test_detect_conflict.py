from backend.capture.conflict_detector import detect_conflict

result = detect_conflict(
    "Ramaiah cannot receive Ibuprofen due to cardiac stent and antiplatelet therapy."
)

print(result)