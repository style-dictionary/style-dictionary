---
'style-dictionary': patch
---

Quote font family names that are not valid unquoted CSS identifiers (such as names with commas, slashes, leading digits, or spaces) in `fontFamily/css`, and keep a DTCG `fontFamily` string `$value` as a single font name per the DTCG specification instead of splitting it on commas. Note that in DTCG mode, multi-font fallback stacks must be written as an array (e.g. `["Open Sans", "sans-serif"]`); non-DTCG string tokens still split comma-separated stacks as before.
