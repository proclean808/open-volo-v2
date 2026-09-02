from autopilot.lattice import _locked

def idempotency(*_a, **_k):
    _locked("lattice.idempotency")
