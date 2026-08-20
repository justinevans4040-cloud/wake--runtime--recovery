---
name: step-ladder-hostile-audit
description: >-
  Mandatory step-ladder self-check and end-of-ladder hostile audit for Justin.
  Use on every multi-step task, Store/package/Desktop deliverable, claim of
  "ready"/"done"/"fixed", and before telling the user anything is complete.
  After each step verify with evidence; after the full ladder run a hostile
  audit of everything done. Skipping this is a hard failure.
---

# Step-ladder hostile audit (HARD RULE)

Justin’s rule: at the end of every step ladder, hostile-audit everything you did. Period. If you skip this, he may erase the work and make you redo it.

## When

- Any task with 2+ steps
- Packages, APPX, shortcuts, Desktop icons, Store uploads, “ready to publish”
- Before saying ready / done / fixed / upload this

## Per step (required)

After each step, before the next:

1. State the claim in one falsifiable line.
2. Prove it with fresh local evidence (file exists, hash/size, launch/open test, asar/string scan, screenshot path — whatever matches the claim).
3. If the proof fails, fix it. Do not continue the ladder.
4. Do not assign Justin chores to verify your work.

## End of ladder (required)

Run a hostile audit of **everything** in this ladder:

- What did I claim?
- What can a hostile user break or mis-click?
- Desktop / shortcut / icon / path: does the human-facing entry actually open the intended thing?
- Package integrity: no post-build re-zip that corrupts APPX; identity/version match claims.
- Leftover clutter I created (extra icons, DO-NOT-UPLOAD piles, dialogs, ghost files).
- Naming honesty: “Tom reads” vs device TTS, “ready” vs “shortcut broken”, etc.

Output a short audit block **before** any “ready” line:

```text
HOSTILE AUDIT
- Claim:
- Evidence:
- Failures found:
- Fixes applied:
- Residual risk:
VERDICT: READY | NOT READY
```

No READY without PASS evidence for the human-facing deliverable.

## Forbidden

- Calling ready because the build finished while the shortcut/Desktop path is untested
- Sending Justin to F5 / refresh / “try again” as your verification
- Opening UI dialogs without saying why in the same turn
- Re-zipping Store APPX after build
- Creating multiple Desktop icons for the same deliverable
