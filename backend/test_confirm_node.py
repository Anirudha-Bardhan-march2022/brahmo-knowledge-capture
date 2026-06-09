from backend.capture.node_creator import confirm_node

candidate = {
    "type": "DECISION",
    "title": "Tramadol Trial",
    "content": "Tramadol 50mg trial initiated.",
    "importance": 0.70,
    "department": "medicine",
    "suggested_level": "patient"
}

result = confirm_node(
    candidate,
    patient_name="Ramaiah"
)

print(result)