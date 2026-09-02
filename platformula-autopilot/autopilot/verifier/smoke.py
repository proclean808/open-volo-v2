from autopilot.verifier import _locked

def smoke(*_a, **_k):
    _locked("verifier.smoke")
