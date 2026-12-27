---
'style-dictionary': patch
---

Keep references to object and array values, such as DTCG dimension and color objects and fontFamily arrays, when expanding composite tokens, so `outputReferences` can still print them. References to nested composites that get expanded are still resolved.
