from autopilot.lattice import _locked

def capabilities(*_a, **_k):
    _locked("lattice.capabilities")
