from autopilot.verifier import _locked

def static(*_a, **_k):
    _locked("verifier.static")
