#!/usr/bin/env python3
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from autopilot.cli import main
print("LOCKED: package validation waits on Lattice ACCEPT")\nsys.exit(4)
