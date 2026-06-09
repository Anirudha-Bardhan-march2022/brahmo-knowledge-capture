from backend.models.conflict import ConflictResult

result = ConflictResult(
    classification="UPDATE",
    similarity=0.94,
    existing_node_id="N-045",
    existing_title="Ramaiah: Absolute NSAID Contraindication",
    available_actions=[
        "MERGE",
        "UPDATE_EXISTING",
        "CREATE_NEW",
        "DISMISS"
    ]
)

print(result.model_dump())