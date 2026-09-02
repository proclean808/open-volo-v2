from autopilot.drivechain import _locked

def scheduler(*_a, **_k):
    _locked("drivechain.scheduler")
