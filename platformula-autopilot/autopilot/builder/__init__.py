LOCKED = "α Builder is LOCKED until Capability IR v0.1 is frozen."


def refuse() -> None:
    raise PermissionError(LOCKED)
