from autopilot.lattice import _locked

def authorize(*_a, **_k):
    _locked("lattice.authorize")
