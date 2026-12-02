"""Recover an RGBA image from two renders of the same sprite sheet: one on black, one on white.
alpha = 1 - (white - black)/255 ; colour = black / alpha.  Usage: matte.py black.png white.png out.png"""
import sys, numpy as np
from PIL import Image
b = np.asarray(Image.open(sys.argv[1]).convert("RGB")).astype(np.float32)
w = np.asarray(Image.open(sys.argv[2]).convert("RGB")).astype(np.float32)
a = 1.0 - (w - b).mean(axis=2) / 255.0
a = np.clip(a, 0, 1)
c = np.where(a[..., None] > 1e-4, b / np.maximum(a[..., None], 1e-4), 0)
out = np.dstack([np.clip(c, 0, 255), a * 255]).astype(np.uint8)
Image.fromarray(out, "RGBA").save(sys.argv[3])
print("ok", out.shape)
