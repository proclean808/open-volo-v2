from autopilot.runtime import _locked

def verifier(*_a, **_k):
    _locked("runtime.verifier")
