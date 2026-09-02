from autopilot.drivechain import _locked

def receipts(*_a, **_k):
    _locked("drivechain.receipts")
