---
'style-dictionary': patch
---

`convertToDTCG` no longer moves a type up to a group when that group also contains tokens without a type. Before, those untyped tokens would inherit the group `$type` after the conversion, for example a `2px` token next to a color token became a `color` token.
