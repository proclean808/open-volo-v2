from autopilot.runtime import _locked

def sandbox(*_a, **_k):
    _locked("runtime.sandbox")
