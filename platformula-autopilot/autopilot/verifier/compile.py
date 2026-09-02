from autopilot.verifier import _locked

def compile(*_a, **_k):
    _locked("verifier.compile")
