---
'style-dictionary': patch
---

`minifyDictionary` format helper no longer throws "Cannot convert undefined or null to object" when the object it is given contains `null` properties (for example a `description: null` from a design tool export); `null` properties are now kept as they are.
