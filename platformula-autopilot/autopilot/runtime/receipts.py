from autopilot.runtime import _locked

def receipts(*_a, **_k):
    _locked("runtime.receipts")
