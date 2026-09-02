from autopilot.runtime import _locked

def subprocess_policy(*_a, **_k):
    _locked("runtime.subprocess_policy")
