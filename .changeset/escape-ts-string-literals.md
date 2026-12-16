---
'style-dictionary': patch
---

Escape backslashes and line breaks in the string literal types that `getTypeScriptType` creates with `outputStringLiterals` (used by `typescript/es6-declarations`), so the declared type matches the exported value. For example a token value `C:\temp` is now declared as `"C:\\temp"` instead of `"C:\temp"`, and a value with a line break no longer makes the format throw.
