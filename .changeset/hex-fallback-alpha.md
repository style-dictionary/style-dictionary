---
'style-dictionary': patch
---

Color transforms now keep the `alpha` of a DTCG color that is outside the sRGB gamut and has a `hex` fallback. Previously the `hex` fallback replaced the whole color, so a semi-transparent color became fully opaque.
