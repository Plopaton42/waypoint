"""Empreintes de pneus : la bande de roulement à plat, là où la gomme touche le sol.

Images blanches sur transparent, utilisées comme masque CSS. Usage : python print.py <dossier>
"""
import ast
import math
import pathlib
import sys

import numpy as np
from PIL import Image

# Les motifs viennent de render.py, sans charger Blender.
source = ast.parse((pathlib.Path(__file__).parent / "render.py").read_text())
keep = [n for n in source.body if isinstance(n, ast.FunctionDef) and n.name in ("smooth", "wave", "zig", "pattern")]
scope = {"np": np, "math": math, "R": 316.0, "HALF": 84.0}
exec(compile(ast.Module(keep, []), "motifs", "exec"), scope)

for name, pitches, count in (("vee", 62, 8), ("asym", 70, 8)):
    # Un nombre entier de motifs : l'image se répète sans raccord visible.
    length = 2 * math.pi * 316 / pitches * count
    W, H = round(length * 4), 168 * 4
    a, x = np.meshgrid(np.linspace(0, length, W, endpoint=False), np.linspace(-84, 84, H))
    touch = np.clip(1.6 - scope["pattern"](name, x, a), 0, 1)
    alpha = Image.fromarray((touch * 255).astype("uint8")).resize((W // 2, H // 2), Image.LANCZOS)
    out = Image.new("RGBA", alpha.size, (255, 255, 255, 0))
    out.putalpha(alpha)
    out.save(f"{sys.argv[1]}/print-{name}.webp", quality=70, method=6)
    print(name, alpha.size)
