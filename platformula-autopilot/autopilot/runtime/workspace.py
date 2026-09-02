from autopilot.runtime import _locked

def workspace(*_a, **_k):
    _locked("runtime.workspace")
