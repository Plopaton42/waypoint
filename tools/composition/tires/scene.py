"""Rend les deux photos de la page « liste de pneus » : les pneus dans la neige, la pile de quatre.

Usage, hors CI : v/bin/python tools/composition/tires/scene.py neige|pile <fichier.png> [--draft]
"""
import math
import sys
from pathlib import Path

import bpy
import numpy as np
from mathutils import Euler, Vector, noise

sys.path.insert(0, str(Path(__file__).parent))
from render import area, tire  # noqa: E402


def grid(name, x0, x1, y0, y1, nx, ny, height):
    """Un terrain : height(x, y) donne l'altitude."""
    xs, ys = np.linspace(x0, x1, nx), np.linspace(y0, y1, ny)
    v = [(x, y, height(x, y)) for y in ys for x in xs]
    f = [(j * nx + i, j * nx + i + 1, (j + 1) * nx + i + 1, (j + 1) * nx + i) for j in range(ny - 1) for i in range(nx - 1)]
    me = bpy.data.meshes.new(name)
    me.from_pydata(v, [], f)
    me.polygons.foreach_set("use_smooth", np.ones(len(f), bool))
    ob = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(ob)
    return ob


def snow_material():
    m = bpy.data.materials.new("neige"); m.use_nodes = True
    t = m.node_tree; b = t.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (0.82, 0.89, 0.98, 1)
    b.inputs["Roughness"].default_value = 0.62
    b.inputs["Subsurface Weight"].default_value = 0.35
    b.inputs["Subsurface Radius"].default_value = (0.25, 0.32, 0.45)
    b.inputs["Subsurface Scale"].default_value = 0.4
    n = t.nodes.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = 9; n.inputs["Detail"].default_value = 9
    c = t.nodes.new("ShaderNodeTexCoord"); bump = t.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.35; bump.inputs["Distance"].default_value = 0.12
    t.links.new(c.outputs["Object"], n.inputs["Vector"])
    t.links.new(n.outputs["Fac"], bump.inputs["Height"]); t.links.new(bump.outputs["Normal"], b.inputs["Normal"])
    return m


def dust(material):
    """Une neige fine posée sur ce qui regarde le ciel."""
    t = material.node_tree; b = t.nodes["Principled BSDF"]
    geo = t.nodes.new("ShaderNodeNewGeometry"); sep = t.nodes.new("ShaderNodeSeparateXYZ")
    n = t.nodes.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = 3.2; n.inputs["Detail"].default_value = 10
    add = t.nodes.new("ShaderNodeMath"); add.operation = "MULTIPLY_ADD"; add.inputs[1].default_value = 0.9
    ramp = t.nodes.new("ShaderNodeMapRange")
    ramp.inputs["From Min"].default_value = 1.08; ramp.inputs["From Max"].default_value = 1.2
    mix = t.nodes.new("ShaderNodeMix"); mix.data_type = "RGBA"
    mix.inputs["A"].default_value = (0.013, 0.014, 0.016, 1); mix.inputs["B"].default_value = (0.86, 0.9, 0.96, 1)
    t.links.new(geo.outputs["Position"], n.inputs["Vector"])
    t.links.new(geo.outputs["Normal"], sep.inputs[0])
    t.links.new(n.outputs["Fac"], add.inputs[0]); t.links.new(sep.outputs["Z"], add.inputs[2])
    t.links.new(add.outputs[0], ramp.inputs["Value"]); t.links.new(ramp.outputs[0], mix.inputs["Factor"])
    t.links.new(mix.outputs["Result"], b.inputs["Base Color"])


def fir(x, y, z, h, mat, seed):
    """Un sapin enneigé, vu flou : des cônes irréguliers empilés."""
    rng = np.random.default_rng(seed); v, f = [], []
    for k in range(9):
        base, r = z + h * (0.08 + k * 0.095), h * 0.22 * (1 - k / 9.5)
        s = len(v); v.append((x, y, base + h * 0.2))
        for i in range(22):
            a = i / 22 * 2 * math.pi; q = r * rng.uniform(0.6, 1.1)
            v.append((x + q * math.cos(a), y + q * math.sin(a), base - rng.uniform(0, 0.04) * h))
        f += [(s, s + 1 + i, s + 1 + (i + 1) % 22) for i in range(22)]
    me = bpy.data.meshes.new("sapin"); me.from_pydata(v, [], f); me.materials.append(mat)
    bpy.context.collection.objects.link(bpy.data.objects.new("sapin", me))


def pile(out, draft):
    """Quatre pneus empilés sur un sol clair, lumière de fenêtre à gauche."""
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    for i, name in enumerate(("vee", "vee", "vee", "vee")):
        ob = tire(name)
        ob.rotation_euler = Euler((0, math.radians(90), math.radians(37 * i)))
        ob.location = (6.4 + (0.12, -0.1, 0.08, -0.05)[i], (0.1, -0.05, 0, 0.08)[i], 1.03 + i * 2.05)
    floor = bpy.data.materials.new("sol"); floor.use_nodes = True
    b = floor.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (0.62, 0.72, 0.93, 1); b.inputs["Roughness"].default_value = 0.5
    g = grid("sol", -60, 60, -40, 40, 160, 160, lambda x, y: 0 if y < 9 else ((y - 9) / 9) ** 2 * 2)
    g.data.materials.append(floor)
    area((-14, -8, 13), (7, 9), 5200, (5, 0, 3)); area((16, -10, 9), (3, 9), 1700, (6, 0, 4))
    w = bpy.data.worlds.new("ciel"); sc.world = w; w.use_nodes = True
    bg = w.node_tree.nodes["Background"]; bg.inputs[0].default_value = (0.8, 0.88, 1, 1); bg.inputs[1].default_value = 0.75
    shoot(sc, out, (0, -34, 9.5), (0, 0, 3.9), 46, 34, (2100, 600), draft)


def shoot(sc, out, at, target, lens, focus, size, draft):
    cam = bpy.data.cameras.new("c"); cam.lens = lens; cam.sensor_width = 36
    c = bpy.data.objects.new("c", cam); c.location = at
    c.rotation_euler = (Vector(target) - c.location).to_track_quat("-Z", "Y").to_euler()
    cam.dof.use_dof = True; cam.dof.focus_distance = focus; cam.dof.aperture_fstop = 0.045
    bpy.context.collection.objects.link(c); sc.camera = c
    sc.render.engine = "CYCLES"; sc.cycles.samples = 20 if draft else 56; sc.cycles.use_denoising = True
    sc.render.resolution_x, sc.render.resolution_y = (1000, round(1000 * size[1] / size[0])) if draft else size
    sc.view_settings.view_transform = "AgX"; sc.view_settings.look = "AgX - Medium High Contrast"; sc.view_settings.exposure = 1.2
    sc.render.image_settings.file_format = "PNG"; sc.render.filepath = out
    bpy.ops.render.render(write_still=True)


def neige(out, draft):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    snow = snow_material()

    # (motif, x, y, orientation, inclinaison) : l'axe du pneu est x.
    stand = [("vee", 7.4, -1.0, 52, 0), ("vee2", 13.6, 2.6, 128, 0), ("block", 19.4, 9.0, 60, 0)]
    for name, x, y, turn, lean in stand:
        ob = tire(name); ob.location = (x, y, 3.16 - 0.34)
        ob.rotation_euler = Euler((0, math.radians(lean), math.radians(turn - 90)))
        dust(ob.data.materials[0])

    def ground(x, y):
        h = 0.16 * noise.noise((x * 0.35, y * 0.35, 0)) + 0.05 * noise.noise((x * 1.7, y * 1.7, 3))
        for _, tx, ty, _, _ in stand:  # la neige se tasse et remonte autour des pneus
            d = math.hypot(x - tx, y - ty)
            h += 0.2 * math.exp(-((d - 1.9) ** 2) / 0.9) - 0.12 * math.exp(-(d ** 2) / 1.2)
        return h
    n = 400 if draft else 900
    g = grid("sol", -34, 40, -22, 40, n, n, ground); g.data.materials.append(snow)
    far = grid("collines", -170, 190, 40, 190, 160, 60,
               lambda x, y: -0.3 + (y - 40) * 0.05 + ((y - 40) / 150) ** 1.4 * 20 * (0.7 + noise.noise((x * 0.018, y * 0.02, 7))))
    far.data.materials.append(snow)
    green = bpy.data.materials.new("sapin"); green.use_nodes = True
    green.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (0.3, 0.38, 0.46, 1)
    dust(green)
    haze = green.node_tree.nodes["Principled BSDF"]  # la brume du matin éclaircit les sapins
    haze.inputs["Emission Color"].default_value = (0.55, 0.68, 0.85, 1); haze.inputs["Emission Strength"].default_value = 0.45
    rng = np.random.default_rng(4)
    for i in range(90):
        x, y = rng.uniform(-95, 110), rng.uniform(48, 96)
        fir(x, y, (y - 40) * 0.05 - 0.6, rng.uniform(7, 14), green, i)

    sun = bpy.data.lights.new("soleil", "SUN"); sun.energy = 4.2; sun.angle = math.radians(1.6); sun.color = (1, 0.86, 0.7)
    so = bpy.data.objects.new("soleil", sun); so.rotation_euler = Vector((-0.75, -0.18, -0.36)).to_track_quat("-Z", "Y").to_euler()
    so.rotation_euler = Vector((-0.8, 0.34, -0.36)).to_track_quat("-Z", "Y").to_euler()
    bpy.context.collection.objects.link(so)
    w = bpy.data.worlds.new("ciel"); sc.world = w; w.use_nodes = True
    bg = w.node_tree.nodes["Background"]; bg.inputs[0].default_value = (0.55, 0.74, 1, 1); bg.inputs[1].default_value = 0.85

    shoot(sc, out, (0, -46, 5.2), (0, 0, 3.2), 45, 45.5, (2880, 576), draft)


if __name__ == "__main__":
    {"neige": neige, "pile": pile}[sys.argv[1]](sys.argv[2], "--draft" in sys.argv)
