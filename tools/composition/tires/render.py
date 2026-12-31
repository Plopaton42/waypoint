"""Rend les photos de pneus de la page « liste de pneus » avec Blender (Cycles).

Un pneu 205/55 R16 à l'échelle : le profil, puis la bande de roulement creusée dans la géométrie.
Aucune marque n'est gravée, seulement la dimension. Six motifs et leurs variantes. Usage, hors CI :
    uv venv v -p 3.13 && uv pip install -p v bpy numpy pillow
    v/bin/python tools/composition/tires/render.py <dossier de sortie> [motif...] [--draft]
"""
import math
import sys

import bpy
import numpy as np
from PIL import Image, ImageDraw, ImageFont

N = 3000
R, HALF = 316.0, 84.0


def smooth(d, w, soft=0.7):
    """1 au fond d'une rainure de demi-largeur w, 0 dehors."""
    return np.clip((w - np.abs(d)) / soft + 0.5, 0, 1)


def wave(p, pitch):
    return (p + pitch / 2) % pitch - pitch / 2


def zig(x, period, amp):
    return amp * (2 * np.abs(2 * ((x / period) % 1) - 1) - 1)


def pattern(name, x, a):
    """Profondeur de sculpture en mm. x : travers, a : longueur sur la circonférence.
    Le suffixe `-b` donne une variante : miroir, rainures écartées, pas plus long."""
    second = name.endswith("-b")
    name = name.removesuffix("-b")
    k_pitch = 0.74 if second else 1
    edge = np.abs(x)
    if second:
        x = -x * 0.9
    L = 2 * math.pi * R
    ax = np.abs(x)
    d = np.zeros_like(x)
    g = lambda at, w, depth=7.0: smooth(x - at, w) * depth
    p = lambda n: L / round(n * k_pitch)
    if name == "vee":  # 4 saisons, directionnel
        q = p(62)
        side = np.where(x > 0, 0, q / 2)
        curve = 46 * (ax / HALF) ** 0.72
        lead = wave(a + side - curve, q)
        d = smooth(lead, 1.4 + 3.1 * ax / HALF) * 7 * (ax > 3)
        d = np.maximum(d, smooth(ax - 27 - 0.16 * wave(a + side - curve, q), 2.2) * 6.5)
        d = np.maximum(d, smooth(ax - 56 - 0.2 * wave(a + side - curve, q), 1.7) * 6)
        for k in (0.3, 0.5, 0.7):
            s = wave(a + side - curve + k * q + zig(x, 7, 1.1), q)
            d = np.maximum(d, smooth(s, 0.55, 0.5) * 5 * (ax > 6) * (ax < 78))
    elif name == "vee2":  # 4 saisons, V large et pavés
        q = p(54)
        side = np.where(x > 0, 0, q / 2)
        curve = 30 * (ax / HALF) + 16 * np.sin(ax / HALF * math.pi / 2)
        lead = wave(a + side - curve, q)
        d = smooth(lead, 2.2 + 2.6 * (ax / HALF)) * 7
        d = np.maximum(d, smooth(ax - 14, 2.6) * 7)
        d = np.maximum(d, smooth(ax - 48, 3.2) * 7)
        for k in (0.26, 0.42, 0.58, 0.74):
            d = np.maximum(d, smooth(wave(a + side - curve * 0.8 + k * q, q), 0.5, 0.5) * 4.5 * (ax > 18) * (ax < 80))
    elif name == "asym":  # été, asymétrique
        for at, w in ((-47, 4.4), (-17, 5), (15, 5), (45, 3.6)):
            d = np.maximum(d, g(at, w))
        q = p(70)
        out = wave(a + 0.35 * x, q)
        d = np.maximum(d, smooth(out, 1.7) * 5.5 * (x > 51))
        d = np.maximum(d, smooth(wave(a - 0.3 * x, q), 1.5) * 5.5 * (x < -53))
        d = np.maximum(d, smooth(wave(a + 0.9 * x, q), 0.9) * 4 * (x > 21) * (x < 36))
        d = np.maximum(d, smooth(wave(a + 0.9 * x, q), 0.8) * 4 * (x > -11) * (x < 4))
        d = np.maximum(d, smooth(wave(a + 0.9 * x + q / 2, q), 0.8) * 4 * (x > -42) * (x < -28))
    elif name == "rib":  # été, rainures droites
        for at, w in ((-36, 5.4), (0, 5), (36, 5.4)):
            d = np.maximum(d, g(at, w))
        q = p(60)
        d = np.maximum(d, smooth(wave(a + 0.5 * ax, q), 2) * 5.5 * (ax > 46))
        d = np.maximum(d, smooth(wave(a - 1.3 * x, q), 1.2) * 4.5 * (ax > 14) * (ax < 31))
        d = np.maximum(d, smooth(wave(a + q / 2 + 0.5 * ax, q), 0.5, 0.5) * 4 * (ax > 50))
    elif name == "sport":  # été, lignes obliques
        for at, w in ((-44, 5), (-14, 5.2), (18, 5.2)):
            d = np.maximum(d, g(at, w))
        q = p(48)
        d = np.maximum(d, smooth(wave(a - 26 * np.sin((x - 24) / 60 * math.pi / 2), q), 1.6 + 0.03 * ax) * 6 * (x > 30))
        d = np.maximum(d, smooth(wave(a + 1.5 * x, q), 1.2) * 5 * (x > -38) * (x < -24))
        d = np.maximum(d, smooth(wave(a + 0.25 * x, q), 1.8) * 5.5 * (x < -50))
        d = np.maximum(d, g(29, 1.0, 3))
    else:  # "block" : 4 saisons, pavés symétriques
        for at in (-46, -15.5, 15.5, 46):
            d = np.maximum(d, smooth(x - at - zig(a, p(66), 1.6), 3.9) * 7)
        q = p(66)
        d = np.maximum(d, smooth(wave(a + 0.45 * x, q), 1.9) * 6 * (ax > 19))
        d = np.maximum(d, smooth(wave(a + 0.45 * x + q / 2, q), 1.1) * 5 * (ax < 12))
        for k in (0.25, 0.5, 0.75):
            d = np.maximum(d, smooth(wave(a + 0.45 * x + k * q + zig(x, 6, 1), q), 0.5, 0.5) * 5 * (ax > 20) * (ax < 80))
    return d * np.clip((HALF - 1 - edge) / 3 + 1, 0, 1)


def profile():
    """Points (x, r) d'un bord à l'autre, avec un pas serré sur la bande de roulement."""
    right = [(0, 316), (30, 315.6), (60, 314.2), (76, 312), (84, 308.5), (91, 301), (97, 289), (101.5, 274),
             (102.5, 258), (100, 240), (95.5, 224), (93, 214), (90, 207), (84, 203.5), (76, 203.5), (74, 210),
             (80, 226), (87, 250), (87, 272), (78, 296), (60, 304), (30, 305.5), (0, 306)]
    pts = np.array(right, float)
    t = np.r_[0, np.cumsum(np.hypot(*np.diff(pts, axis=0).T))]
    from numpy import interp
    fine = np.linspace(0, t[-1], 4000)
    x, r = interp(fine, t, pts[:, 0]), interp(fine, t, pts[:, 1])
    k = np.hanning(181); k /= k.sum()
    pad = lambda v, sign: np.r_[sign * v[90:0:-1] + (0 if sign < 0 else 0), v, v[-2:-92:-1]]
    x2 = np.convolve(pad(x, -1), k, "valid"); r2 = np.convolve(pad(r, 1), k, "valid")
    end = np.searchsorted(t, 0) or 0
    s_tread = np.linspace(0, 84, 105)
    s_side = np.linspace(84, 222, 150)[1:]
    s_in = np.linspace(222, t[-1], 60)[1:]
    s = np.r_[s_tread, s_side, s_in]
    X, Rr = interp(s, fine, x2), interp(s, fine, r2)
    return np.r_[-X[:0:-1], X], np.r_[Rr[:0:-1], Rr], np.r_[-s[:0:-1], s]


def lettering(theta, r):
    """Relief du flanc : la dimension en grand, deux filets."""
    W, H, S = 4096, 220, 4096 / (2 * math.pi)
    img = Image.new("L", (W, H), 0)
    dr = ImageDraw.Draw(img)
    F = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
    for text, at, size in (("205/55 R16", 0.12, 88), ("91 V", 0.33, 88), ("205/55 R16", 0.62, 88), ("91 V", 0.83, 88),
                           ("TUBELESS   RADIAL   M+S", 0.42, 34), ("ROTATION  \u25b6", 0.92, 34)):
        f = ImageFont.truetype(F, size)
        w = dr.textlength(text, font=f)
        dr.text((at * W, H / 2 - size * 0.6), text, font=f, fill=255)
    px = np.asarray(img, float) / 255
    u = ((theta / (2 * math.pi)) % 1) * (W - 1)
    v = (283 - r) / 46 * (H - 1)
    ok = (v >= 0) & (v < H - 1)
    out = np.zeros_like(theta)
    out[ok] = px[v[ok].astype(int), u[ok].astype(int)]
    return out


def tire(name):
    X, Rr, S = profile()
    M = len(X)
    th = np.arange(N) / N * 2 * math.pi
    T, XX = np.meshgrid(th, X)
    RR = np.repeat(Rr[:, None], N, 1); SS = np.repeat(S[:, None], N, 1)
    dx, dr = np.gradient(X), np.gradient(Rr)
    n = np.hypot(dx, dr); nx, nr = -dr / n, dx / n
    depth = np.where(np.abs(SS) <= 84, pattern(name, np.clip(SS, -84, 84), T * R), 0)
    outer = (np.abs(SS) > 84) & (np.abs(SS) < 210)
    raise_ = np.zeros_like(depth)
    raise_[outer] = lettering(T[outer] * np.sign(XX[outer]), RR[outer]) * 0.9
    raise_ += outer * (np.abs(RR - 287) < 0.9) * 0.9 + outer * (np.abs(RR - 226) < 1.4) * 1.6
    # Épaulement strié, comme sur un vrai flanc.
    raise_ += outer * (RR < 301) * (RR > 291) * (np.sin(T * 360) > 0) * 0.5
    h = raise_ - depth
    XX = XX + nx[:, None] * h; RR = RR + nr[:, None] * h
    v = np.stack([XX, RR * np.sin(T), RR * np.cos(T)], -1).reshape(-1, 3) / 100
    i, j = np.meshgrid(np.arange(M), np.arange(N), indexing="ij")
    i2 = (i + 1) % M
    j2 = (j + 1) % N
    f = np.stack([i * N + j, i2 * N + j, i2 * N + j2, i * N + j2], -1).reshape(-1, 4)
    me = bpy.data.meshes.new(name)
    me.vertices.add(len(v)); me.vertices.foreach_set("co", v.astype(np.float32).ravel())
    me.loops.add(f.size); me.loops.foreach_set("vertex_index", f.astype(np.int32).ravel())
    me.polygons.add(len(f)); me.polygons.foreach_set("loop_start", np.arange(0, f.size, 4, dtype=np.int32))
    me.update(calc_edges=True)
    me.polygons.foreach_set("use_smooth", np.ones(len(f), bool))
    ob = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(ob)
    m = bpy.data.materials.new("gomme"); m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (0.013, 0.014, 0.016, 1)
    b.inputs["Roughness"].default_value = 0.46
    b.inputs["Specular IOR Level"].default_value = 0.42
    me.materials.append(m)
    return ob


def area(loc, size, power, target=(0, 0, 0)):
    from mathutils import Vector
    l = bpy.data.lights.new("a", "AREA"); l.shape = "RECTANGLE"; l.size, l.size_y = size; l.energy = power
    o = bpy.data.objects.new("a", l); o.location = loc
    o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat("-Z", "Y").to_euler()
    bpy.context.collection.objects.link(o)


def main():
    args = [a for a in sys.argv[1:] if a != "--draft"]
    draft = "--draft" in sys.argv
    out, names = args[0], args[1:] or [n + v for n in ("vee", "vee2", "asym", "rib", "sport", "block") for v in ("", "-b")]
    from mathutils import Vector
    for name in names:
        bpy.ops.wm.read_factory_settings(use_empty=True)
        sc = bpy.context.scene
        tire(name)
        area((10, -3, 7), (3, 7), 1250); area((-6, -11, 3), (3, 8), 1300); area((-3, 2, 10), (8, 4), 1300)
        area((8, 6, 0), (2, 8), 500)
        w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True
        w.node_tree.nodes["Background"].inputs[0].default_value = (1, 1, 1, 1)
        w.node_tree.nodes["Background"].inputs[1].default_value = 0.16
        cam = bpy.data.cameras.new("c"); cam.lens = 85
        c = bpy.data.objects.new("c", cam); c.location = (9.4, -15, 2.2)
        c.rotation_euler = (Vector((0, 0, 0)) - c.location).to_track_quat("-Z", "Y").to_euler()
        bpy.context.collection.objects.link(c); sc.camera = c
        sc.render.engine = "CYCLES"; sc.cycles.samples = 24 if draft else 160
        sc.cycles.use_denoising = True
        sc.render.film_transparent = True
        sc.render.resolution_x, sc.render.resolution_y = (420, 480) if draft else (840, 960)
        sc.view_settings.view_transform = "Standard"; sc.view_settings.exposure = 0.2
        sc.render.image_settings.file_format = "PNG"; sc.render.image_settings.color_mode = "RGBA"
        sc.render.filepath = f"{out}/{name}.png"
        bpy.ops.render.render(write_still=True)


if __name__ == "__main__":
    main()
