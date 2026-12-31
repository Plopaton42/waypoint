"""Rend les images de studio de la page « liste de pneus » : la roue montée, et chaque pneu vu de face.

De face, seule la sculpture distingue deux pneus : c'est elle qu'on montre. La sculpture se répète à
chaque pavé, donc huit images sur un pas suffisent pour faire rouler le pneu sans fin.

Usage, hors CI, avec un HDRI de studio libre de droits (CC0, paquet npm @pmndrs/assets) :
    v/bin/python tools/composition/tires/studio.py <studio.exr> roue|nuit|gros|clair|face <dossier> [motif...] [--draft | --first]
"""
import math
import sys
from pathlib import Path

import bpy
import numpy as np
from mathutils import Euler, Vector

sys.path.insert(0, str(Path(__file__).parent))
import render  # noqa: E402

PITCH = {"vee": 62, "vee2": 54, "asym": 70, "rib": 60, "sport": 48, "block": 66}


def material(name, color, metal, rough, coat=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*color, 1)
    b.inputs["Metallic"].default_value = metal
    b.inputs["Roughness"].default_value = rough
    b.inputs["Coat Weight"].default_value = coat
    b.inputs["Coat Roughness"].default_value = 0.08
    return m


def lathe(name, points, mat, n=256):
    """Un solide de révolution autour de x. points : (x, rayon) en centimètres / 10."""
    p = np.array(points, float)
    th = np.arange(n) / n * 2 * math.pi
    v = [(x, r * math.sin(t), r * math.cos(t)) for x, r in p for t in th]
    f = [(i * n + j, (i + 1) * n + j, (i + 1) * n + (j + 1) % n, i * n + (j + 1) % n) for i in range(len(p) - 1) for j in range(n)]
    me = bpy.data.meshes.new(name)
    me.from_pydata(v, [], f)
    me.polygons.foreach_set("use_smooth", np.ones(len(f), bool))
    me.materials.append(mat)
    ob = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(ob)
    mod = ob.modifiers.new("b", "BEVEL"); mod.width = 0.02; mod.segments = 3; mod.limit_method = "ANGLE"; mod.harden_normals = True
    return ob


def spoke(angle, mat, sx):
    """Une branche : de la jante au moyeu, creusée vers le centre, plus fine au milieu."""
    rows = 26
    v, f = [], []
    for k in range(rows):
        t = k / (rows - 1)
        r = 0.36 + t * (1.93 - 0.36)
        half = 0.17 - 0.055 * math.sin(math.pi * min(1, t * 1.05)) ** 0.8 + 0.05 * t ** 6
        face = 0.70 + 0.17 * t ** 1.5 - 0.10 * math.exp(-((t - 0.05) ** 2) / 0.03)
        back = face - (0.42 - 0.14 * t)
        crown = 0.06
        for y, x in ((-half * 1.16, back), (-half, face - 0.05), (-half * 0.82, face), (0, face + crown), (half * 0.82, face), (half, face - 0.05), (half * 1.16, back)):
            v.append((sx * x, y, r))
    for k in range(rows - 1):
        for j in range(6):
            a = k * 7 + j
            f.append((a, a + 1, a + 8, a + 7))
        f.append((k * 7 + 6, k * 7, k * 7 + 7, k * 7 + 13))
    me = bpy.data.meshes.new("branche")
    me.from_pydata(v, [], f)
    me.materials.append(mat)
    me.polygons.foreach_set("use_smooth", np.ones(len(f), bool))
    ob = bpy.data.objects.new("branche", me)
    ob.rotation_euler = Euler((angle, 0, 0))
    bpy.context.collection.objects.link(ob)
    s = ob.modifiers.new("s", "SUBSURF"); s.levels = s.render_levels = 2
    n = ob.modifiers.new("n", "WEIGHTED_NORMAL")
    n.keep_sharp = True
    return ob


def wheel(name, sx=1):
    """Un pneu monté sur une jante alliage à cinq doubles branches. sx : côté visible."""
    parts = [render.tire(name)]
    alloy = material("alliage", (0.93, 0.94, 0.96), 1, 0.24, 0.4)
    dark = material("fond", (0.035, 0.037, 0.042), 0.9, 0.42)
    steel = material("disque", (0.045, 0.047, 0.052), 1, 0.45)
    rim = [(0.96, 2.12), (0.965, 2.18), (0.93, 2.2), (0.88, 2.17), (0.84, 2.05), (0.8, 1.98), (0.7, 1.95), (0.45, 1.93), (0.2, 1.84), (-0.5, 1.84), (-0.85, 1.98), (-0.95, 2.16)]
    parts.append(lathe("jante", [(sx * x, r) for x, r in rim], alloy))
    parts.append(lathe("moyeu", [(sx * x, r) for x, r in ((0.2, 0.52), (0.62, 0.5), (0.70, 0.44), (0.72, 0.33), (0.68, 0.28), (0.66, 0.02))], alloy))
    parts.append(lathe("cache", [(sx * x, r) for x, r in ((0.66, 0.26), (0.735, 0.255), (0.75, 0.22), (0.752, 0.001))], dark))
    parts.append(lathe("frein", [(sx * x, r) for x, r in ((0.05, 0.45), (0.05, 1.45), (-0.1, 1.45))], steel))
    parts.append(lathe("carter", [(sx * x, r) for x, r in ((-0.35, 0.02), (-0.35, 1.84))], dark))
    for i in range(5):
        for off in (-0.21, 0.21):
            parts.append(spoke(i / 5 * 2 * math.pi + off, alloy, sx))
        a = i / 5 * 2 * math.pi + math.pi / 5
        bolt = lathe("vis", [(sx * x, r) for x, r in ((0.6, 0.055), (0.735, 0.055), (0.745, 0.04), (0.745, 0.001))], steel, 6)
        bolt.location = (0, 0.36 * math.sin(a), 0.36 * math.cos(a))
        parts.append(bolt)
    root = bpy.data.objects.new("roue", None)
    bpy.context.collection.objects.link(root)
    for part in parts:
        part.parent = root
    return root


def rubber(ob, rough=0.5, spec=0.5):
    b = ob.data.materials[0].node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (0.010, 0.0095, 0.009, 1)
    b.inputs["Roughness"].default_value = rough
    b.inputs["Specular IOR Level"].default_value = spec


def stage(hdri, turn, power):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    w = bpy.data.worlds.new("studio"); sc.world = w; w.use_nodes = True
    t = w.node_tree; bg = t.nodes["Background"]
    env = t.nodes.new("ShaderNodeTexEnvironment"); env.image = bpy.data.images.load(hdri)
    co = t.nodes.new("ShaderNodeTexCoord"); mp = t.nodes.new("ShaderNodeMapping")
    mp.inputs["Rotation"].default_value = (0, 0, math.radians(turn))
    t.links.new(co.outputs["Generated"], mp.inputs["Vector"]); t.links.new(mp.outputs["Vector"], env.inputs["Vector"])
    t.links.new(env.outputs["Color"], bg.inputs["Color"]); bg.inputs["Strength"].default_value = power
    return sc


def catcher(z):
    """Un sol invisible qui ne garde que l'ombre : l'image se pose sur n'importe quelle couleur."""
    me = bpy.data.meshes.new("sol")
    me.from_pydata([(-40, -40, z), (40, -40, z), (40, 40, z), (-40, 40, z)], [], [(0, 1, 2, 3)])
    ob = bpy.data.objects.new("sol", me); ob.is_shadow_catcher = True
    bpy.context.collection.objects.link(ob)


def shoot(sc, out, at, target, lens, size, samples):
    cam = sc.camera
    if not cam:
        cam = bpy.data.objects.new("c", bpy.data.cameras.new("c"))
        bpy.context.collection.objects.link(cam); sc.camera = cam
    cam.data.lens = lens; cam.location = at
    cam.rotation_euler = (Vector(target) - cam.location).to_track_quat("-Z", "Y").to_euler()
    sc.render.engine = "CYCLES"; sc.cycles.samples = samples; sc.cycles.use_denoising = True
    sc.render.film_transparent = True
    sc.render.resolution_x, sc.render.resolution_y = size
    sc.view_settings.view_transform = "AgX"; sc.view_settings.look = "AgX - Medium High Contrast"
    sc.view_settings.exposure = 0.5
    sc.render.image_settings.file_format = "PNG"; sc.render.image_settings.color_mode = "RGBA"
    sc.render.filepath = out
    bpy.ops.render.render(write_still=True)


def roue(hdri, out, names, draft):
    sc = stage(hdri, 200, 0.4)
    root = wheel(names[0] if names else "vee")
    rubber(next(c for c in root.children if c.name.startswith(names[0] if names else "vee")), 0.6, 0.25)
    root.rotation_euler = Euler((math.radians(12), 0, math.radians(-62)))
    root.location = (0, 0, 3.16)
    catcher(0)
    render.area((-3, -16, 9), (10, 3), 420, (0, 0, 3)); render.area((11, -9, 3), (1.5, 10), 420, (0, 0, 3)); render.area((-12, -2, 9), (3, 8), 900, (0, 0, 3))
    shoot(sc, f"{out}/roue.png", (0, -30, 4.6), (0, 0, 2.95), 118, (560, 520) if draft else (1500, 1393), 24 if draft else 36)


def nuit(hdri, out, names, draft):
    """Gros plan en contre-jour : la roue sort du noir, coupée par le cadre."""
    sc = stage(hdri, 200, 0.015)
    root = wheel("sport")
    rubber(next(c for c in root.children if c.name.startswith("sport")), 0.42, 0.5)
    root.rotation_euler = Euler((math.radians(18), 0, math.radians(-52)))
    render.area((-7, 5, 9), (9, 1.2), 1500, (0, 0, 0.6)); render.area((9, 3, 4), (1, 8), 900, (0, 0, 0)); render.area((-9, -7, 2), (0.6, 7), 160, (0, 0, 0))
    render.area((3, -12, 9), (6, 1), 130, (0, 0, 0))
    shoot(sc, f"{out}/nuit.png", (0, -16, 0.9), (-3.4, 0, 0.9), 85, (720, 300) if draft else (1920, 800), 24 if draft else 48)


def gros(hdri, out, names, draft):
    """Gros plan de chaque sculpture : un angle par pneu, le dessin éclairé de face et le bord détaché."""
    render.lettering = lambda theta, r: np.zeros_like(theta)
    # Rotation, inclinaison, ce qu'on vise, focale.
    views = {
        "vee": (-8, 16, (0.0, 1.5), 118),
        "vee2": (32, -12, (0.3, 0.7), 92),
        "asym": (-34, 8, (-0.2, 0.9), 96),
        "rib": (4, 0, (0.0, 1.7), 112),
        "sport": (22, 22, (0.4, 1.2), 100),
        "block": (-20, -20, (-0.3, 1.1), 104),
    }
    for name in names or list(PITCH):
        turn, lean, (x, z), lens = views[name]
        sc = stage(hdri, 200, 0.12)
        ob = render.tire(name); rubber(ob, 0.4, 0.6)
        ob.rotation_euler = Euler((0, math.radians(lean), math.radians(turn)))
        render.area((-7, 4, 9), (9, 1.5), 2600, (0, 0, 0.6)); render.area((9, 2, 5), (1.2, 8), 2200, (0, 0, 0)); render.area((-9, -8, 3), (1.2, 8), 1300, (0, 0, 1))
        render.area((2, -10, 11), (8, 2), 1500, (0, 0, 1.4))
        shoot(sc, f"{out}/gros-{name}.png", (0, -16, 1.2), (x, 0, z), lens, (450, 252) if draft else (1000, 560), 16 if draft else 40)


def clair(hdri, out, names, draft):
    """Chaque pneu entier de trois quarts, en lumière de studio, sur fond transparent."""
    render.lettering = lambda theta, r: np.zeros_like(theta)
    views = [(-40, 0), (34, 0), (-24, 9)]
    for i, name in enumerate(list(PITCH)):
        if names and name not in names:
            continue
        turn, lean = views[i % 3]
        sc = stage(hdri, 200, 0.42)
        ob = render.tire(name); rubber(ob, 0.5, 0.4)
        ob.rotation_euler = Euler((0, math.radians(lean), math.radians(turn)))
        render.area((-4, -14, 10), (9, 2), 700, (0, 0, 0)); render.area((11, -5, 5), (1.5, 9), 800, (0, 0, 0)); render.area((-11, -2, 6), (2, 9), 1000, (0, 0, 0))
        shoot(sc, f"{out}/clair-{name}.png", (0, -30, 5), (0, 0, 0), 148, (320, 320) if draft else (840, 840), 20 if draft else 32)


def face(hdri, out, names, draft):
    render.lettering = lambda theta, r: np.zeros_like(theta)
    for name in names or list(PITCH):
        sc = stage(hdri, 90, 0.55)
        ob = render.tire(name); rubber(ob, 0.42)
        render.area((-10, -8, 6), (1.5, 9), 1500, (0, -3, 0)); render.area((9, -5, 9), (3, 6), 700, (0, -3, 0))
        frames = 1 if draft or "--first" in sys.argv else 8
        for i in range(frames):
            ob.rotation_euler = Euler((-2 * math.pi / PITCH[name] * i / 8, 0, 0))
            shoot(sc, f"{out}/{name}-{i}.png", (0, -30, 1.2), (0, 0, 0), 150, (190, 420) if draft else (285, 630), 16)


if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    {"roue": roue, "nuit": nuit, "gros": gros, "clair": clair, "face": face}[args[1]](args[0], args[2], args[3:], "--draft" in sys.argv)
