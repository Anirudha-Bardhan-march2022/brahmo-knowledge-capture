def get_tier(confidence: float) -> str:

    if confidence > 0.85:
        return "HIGH"

    elif confidence >= 0.60:
        return "MEDIUM"

    return "LOW"