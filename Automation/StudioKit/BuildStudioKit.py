#======================================================================================================================
#                                                       BUILDSTUDIOKIT.PY  (LOCAL SHIM — DO NOT MERGE)
#======================================================================================================================
# 🧩 LOCAL SHIM ONLY. This file exists in this package checkout solely so the vendored RenderPreview.py and
#    InspectKit.py, which import KitCatalogue from BuildStudioKit, can find the carrier race-circuit parts.
#
#    DO NOT merge this file into the Frontier branch that already has a real BuildStudioKit.py. There, delete
#    this shim and register CarrierRaceTrackBuilders in the real catalogue instead (see
#    Docs/CarrierRaceTrack/Integration.md). Merging this shim over the real builder would drop the other
#    hundred-plus kit parts from the build.

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from BuildCarrierRaceTrack import KitCatalogue                                              # noqa: E402,F401
