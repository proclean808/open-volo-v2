from autopilot.validate import _locked

def smoke(*_a, **_k):
    _locked("validate.smoke")
