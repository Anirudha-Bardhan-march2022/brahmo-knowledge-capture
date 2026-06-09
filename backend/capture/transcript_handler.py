def prepare_transcript(transcript: str) -> dict:
    """
    Prepare transcript for review.
    """

    transcript = transcript.strip()

    return {
        "original_transcript": transcript,
        "reviewed_transcript": transcript,
        "status": "PENDING_REVIEW"
    }


def confirm_transcript(reviewed_transcript: str) -> dict:
    """
    Doctor has reviewed and confirmed transcript.
    """

    return {
        "transcript": reviewed_transcript.strip(),
        "status": "CONFIRMED"
    }