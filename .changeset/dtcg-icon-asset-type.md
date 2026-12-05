---
'style-dictionary': patch
---

Check the DTCG `$type` in the `iconsWithPrefix` format helper (used by `scss/icons` and `less/icons`), the `sketch/palette` format and the `android/copyImages` action, so icon, color and asset tokens that use `$type` are no longer skipped.
