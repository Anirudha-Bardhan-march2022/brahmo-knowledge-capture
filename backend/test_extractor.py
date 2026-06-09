from backend.capture.extractor import extract_candidates
from backend.capture.confidence_router import get_tier

transcript = """
Ramaiah gari ki molli noppi undi,
Ibuprofen adugutunnaru,
stent valla ivvaledu,
Paracetamol continue cheyandi,
Tramadol try cheddham,
dizziness monitor cheyali.
"""

patient_context = [
    {
        "title": "Ramaiah: Absolute NSAID Contraindication",
        "content": "NSAIDs prohibited"
    }
]

result = extract_candidates(
    transcript,
    "Ramaiah",
    patient_context
)

print(result)

for candidate in result:
    tier = get_tier(candidate["confidence"])

    print()
    print(candidate["title"])
    print("Confidence:", candidate["confidence"])
    print("Tier:", tier)