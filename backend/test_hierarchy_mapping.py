from backend.capture.node_creator import get_hierarchy_level_id

print(
    get_hierarchy_level_id(
        "patient",
        "ortho",
        "Ramaiah"
    )
)

print(
    get_hierarchy_level_id(
        "department",
        "medicine"
    )
)

print(
    get_hierarchy_level_id(
        "hospital",
        None
    )
)