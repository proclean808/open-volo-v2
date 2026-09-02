from autopilot.runtime import _locked

def builder(*_a, **_k):
    _locked("runtime.builder")
