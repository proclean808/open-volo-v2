from autopilot.lattice import _locked

def preconditions(*_a, **_k):
    _locked("lattice.preconditions")
