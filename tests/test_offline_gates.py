"""Offline self-test — reproducibility without any external binary.

Runs the five+1 fail-closed gates (G1-G6) as a subprocess and asserts every
gate PASSes. G1-G6 use only committed assets + Pillow/numpy: NO resvg needed.
resvg 0.50.0 is pinned solely as the optional PNG *regeneration* path
(tools/export_pngs.py); every acceptance property is verifiable offline.
"""
import pathlib
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent


def test_gates_pass_offline():
    proc = subprocess.run(
        [sys.executable, str(ROOT / "tools" / "gates.py")],
        capture_output=True, text=True, timeout=300,
    )
    out = proc.stdout + proc.stderr
    assert proc.returncode == 0, f"gates failed:\n{out[-2000:]}"
    assert "FAIL" not in out, f"gate verdict FAIL present:\n{out[-2000:]}"
    for gate in ("G1", "G2", "G3", "G4", "G5", "G6"):
        assert f"PASS {gate}" in out, f"{gate} verdict missing:\n{out[-2000:]}"
