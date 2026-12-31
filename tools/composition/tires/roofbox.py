"""Rend les coffres de toit de la page « coffres », dans les mêmes lumières que les pneus.

Usage, hors CI, comme studio.py :
    v/bin/python tools/composition/tires/roofbox.py <studio.exr> <dossier> [nom...] [--draft]
"""
import math
import sys
from pathlib import Path

import bpy
import numpy as np
from mathutils import Euler

sys.path.insert(0, str(Path(__file__).parent))
import render  # noqa: E402
import studio  # noqa: E402

# longueur, demi-largeur, hauteur, avancée du nez, nervures, couleur, rugosité, métal
BOXES = {
    "sport": (9.6, 1.75, 1.35, 0.62, 2, (0.006, 0.006, 0.007), 0.16, 0.0),
    "court": (6.6, 2.1, 1.65, 0.5, 3, (0.012, 0.012, 0.013), 0.55, 0.0),
    "titane": (8.8, 2.0, 1.55, 0.58, 2, (0.16, 0.17, 0.19), 0.3, 0.85),
    "blanc": (8.6, 2.05, 1.6, 0.55, 3, (0.75, 0.76, 0.78), 0.22, 0.0),
}


def shell(name, mat, tray):
    """Une coque lissée : section en superellipse, nez plongeant, nervures sur le dessus."""
    length, half, height, nose, ribs, *_ = BOXES[name]
    nu, nv = 220, 160
    u = np.linspace(0, 1, nu)[:, None]
    a = np.linspace(0, math.pi, nv)[None, :]
    ease = lambda t: np.clip(t, 0, 1) ** 0.5  # noqa: E731
    width = half * np.minimum(ease(u / 0.16) ** 0.9, ease((1 - u) / 0.07) ** 0.7) * (0.86 + 0.14 * np.clip(u / nose, 0, 1))
    top = height * np.minimum(np.sin(np.clip(u / nose, 0, 1) * math.pi / 2) ** 0.75, ease((1 - u) / 0.08) ** 0.8)
    n = 2 / 3.4
    y = width * np.sign(np.cos(a)) * np.abs(np.cos(a)) ** n
    z = top * np.abs(np.sin(a)) ** n
    across = np.where(width > 0.01, y / np.maximum(width, 0.01), 0)
    crest = np.clip((u - 0.12) / 0.2, 0, 1) * np.clip((0.95 - u) / 0.1, 0, 1) * (np.sin(a) > 0.55)
    for k in range(ribs):
        c = 0 if ribs == 1 else -0.52 + 1.04 * k / (ribs - 1)
        z = z - 0.075 * crest * np.exp(-((across - c) / 0.10) ** 4)
    x = np.broadcast_to((u - 0.5) * length, y.shape)
    v = np.stack([x, y, z + 0.06], -1).reshape(-1, 3)
    f = [(i * nv + j, i * nv + j + 1, (i + 1) * nv + j + 1, (i + 1) * nv + j) for i in range(nu - 1) for j in range(nv - 1)]
    objects = []
    for part, points, m in (("coque", v, mat), ("bac", v * [1.004, 1.015, -0.34] - [0, 0, 0.02], tray)):
        me = bpy.data.meshes.new(part)
        me.from_pydata(points.tolist(), [], f)
        me.polygons.foreach_set("use_smooth", np.ones(len(f), bool))
        me.materials.append(m)
        ob = bpy.data.objects.new(part, me)
        bpy.context.collection.objects.link(ob)
        objects.append(ob)
    root = bpy.data.objects.new("coffre", None)
    bpy.context.collection.objects.link(root)
    for ob in objects:
        ob.parent = root
    return root


def shot(hdri, out, name, dark, draft):
    sc = studio.stage(hdri, 200, 0.05 if dark else 0.55)
    *_, color, rough, metal = BOXES[name]
    root = shell(name, studio.material("coque", color, metal, rough, 0.6 if rough < 0.4 else 0), studio.material("bac", (0.012, 0.012, 0.013), 0, 0.6))
    root.rotation_euler = Euler((0, math.radians(-4 if dark else 0), math.radians(50 if dark else 36)))
    k = 0.45 if name == "blanc" else 1
    if dark:
        render.area((-6, 7, 9), (12, 1.6), 1500 * k, (0, 0, 0.6)); render.area((10, 2, 5), (1.4, 9), 1100 * k, (0, 0, 0.5)); render.area((-9, -9, 5), (1.2, 8), 420 * k, (0, 0, 0.5))
        studio.shoot(sc, f"{out}/gros-{name}.png", (0, -17, 4.2), (0, 0, 0.6), 60, (320, 256) if draft else (1000, 800), 20 if draft else 32)
    else:
        render.area((-4, -12, 13), (12, 3), 800 * k, (0, 0, 0)); render.area((12, -4, 7), (2, 9), 700 * k, (0, 0, 0)); render.area((-11, 2, 9), (3, 9), 800 * k, (0, 0, 0))
        studio.shoot(sc, f"{out}/clair-{name}.png", (0, -30, 10), (0, 0, 0.45), 112, (320, 256) if draft else (1000, 800), 20 if draft else 36)


if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    for box in args[2:] or BOXES:
        for dark in (True, False):
            shot(args[0], args[1], box, dark, "--draft" in sys.argv)
