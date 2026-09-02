from autopilot.drivechain import _locked

def orchestrator(*_a, **_k):
    _locked("drivechain.orchestrator")
