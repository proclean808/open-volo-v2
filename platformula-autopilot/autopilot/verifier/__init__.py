LOCKED = True

def _locked(name: str):
    raise RuntimeError(f"LOCKED: {name} is unavailable until the Analyzer gate holds.")
