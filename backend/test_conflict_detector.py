from backend.capture.conflict_detector import classify_similarity, detect_conflict

print(classify_similarity(0.97))
print(classify_similarity(0.90))
print(classify_similarity(0.75))
print(classify_similarity(0.50))

print(detect_conflict("Paracetamol should be continued for pain management."))
print(detect_conflict("Tramadol should be tried for pain management."))
print(detect_conflict("Dizziness should be monitored."))