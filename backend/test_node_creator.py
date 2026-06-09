from backend.capture.node_creator import (
    confirm_node,
    dismiss_candidate,
    merge_node
)

candidate = {
    "type": "DECISION",
    "title": "Try Tramadol",
    "content": "Tramadol should be tried for pain management.",
    "importance": 0.6
}

print(confirm_node(candidate))

print()

print(
    dismiss_candidate(
        "C-001",
        "Not clinically relevant"
    )
)

print()

print(
    merge_node(
        "N-045",
        "Previous 9 NSAID refusals documented."
    )
)