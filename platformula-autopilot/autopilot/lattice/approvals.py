from autopilot.lattice import _locked

def approvals(*_a, **_k):
    _locked("lattice.approvals")
