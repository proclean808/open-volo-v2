from autopilot.verifier import _locked

def sandbox(*_a, **_k):
    _locked("verifier.sandbox")
