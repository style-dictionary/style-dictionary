---
'style-dictionary': patch
---

Stop warning about token name collisions for the `json` format. Its output is nested by token path, so tokens with the same name do not overwrite each other.
