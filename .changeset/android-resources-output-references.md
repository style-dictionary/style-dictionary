---
'style-dictionary': patch
---

The `android/resources` format now supports a function for `outputReferences`, such as `outputReferencesFilter`, and no longer throws when a token references a token that is filtered out. Only a value that is exactly one reference is written as a reference. Any other value, for example one with two references, is written as its resolved value, because Android can't combine references.
