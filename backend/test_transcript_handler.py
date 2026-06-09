from backend.capture.transcript_handler import (
    prepare_transcript,
    confirm_transcript
)

transcript = """
Ramaiah gari ki molli noppi undi,
Ibuprofen adugutunnaru,
Paracetamol continue cheyandi,
Tramadol try cheddham.
"""

review = prepare_transcript(transcript)

print(review)

confirmed = confirm_transcript(
    review["reviewed_transcript"]
)

print()
print(confirmed)