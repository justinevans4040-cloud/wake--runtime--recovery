# WAKE Drive Index Template

## Purpose

Use the existing `C:\Users\justi` catalog as the first indexed slice, then add
one catalog per additional drive or cloud root. Do not mix payload files into
the index folder. The index is metadata, hashes, search tags, and move plans.

## Known first slice

| Field | Value |
|---|---|
| Root label | `JUSTI_PROFILE` |
| Source root | `C:\Users\justi` |
| Existing catalog | `C:\Users\Public\Documents\ForgeFront\LenovoCatalogs\JUSTI_20260813-054848\justi_full_catalog.sqlite` |
| Scope | User profile only |
| Payload copied | No |
| Originals moved | No |

## Recommended folder layout

```text
C:\Users\Public\Documents\ForgeFront\DriveIndex\
  ROOTS\
    JUSTI_PROFILE\
      justi_full_catalog.sqlite
      ROOT_MANIFEST.json
      VERIFICATION.txt
    DRIVE_D\
      drive_d_catalog.sqlite
      ROOT_MANIFEST.json
      VERIFICATION.txt
    GOOGLE_DRIVE_G\
      google_drive_g_catalog.sqlite
      ROOT_MANIFEST.json
      VERIFICATION.txt
  MERGED\
    wake_all_roots_index.sqlite
    family-move-plan.csv
    family-summary.json
  TEMPLATES\
    root-manifest.template.json
    wake-drive-index-schema.sql
```

## Root labels

Use stable labels. They become provenance keys later.

| Root label | Example source root |
|---|---|
| `JUSTI_PROFILE` | `C:\Users\justi` |
| `PUBLIC_PROFILE` | `C:\Users\Public` |
| `DRIVE_D` | `D:\` |
| `DRIVE_E` | `E:\` |
| `GOOGLE_DRIVE_G` | `G:\My Drive` |
| `GOOGLE_SHARED_DRIVES_G` | `G:\Shared drives` |
| `ONEDRIVE_JUSTI` | `C:\Users\justi\OneDrive` |
| `EXTERNAL_USB_01` | external drive root |
| `DELL_VAULT` | mounted or SSH-exported Dell vault manifest |

## Required rule

Every catalog must preserve:

- `root_id`
- exact `source_root`
- relative path under that source root
- full source path as observed
- SHA-256 when readable
- size
- modified timestamp
- extension
- detected kind
- file family classification
- read status
- whether payload files were copied or moved

The sorter should use the merged index to create plans. It should not use a live
drive walk unless there is no catalog for that root.

## Next indexing order

1. Confirm the existing `JUSTI_PROFILE` catalog schema and row count.
2. Create a root manifest for `JUSTI_PROFILE`.
3. Pick the next root: usually the biggest non-profile drive, such as `D:\` or
   the Google Drive mounted letter.
4. Run the scanner for that one root into its own folder.
5. Verify row count, unreadable files, and payload copied/moved = 0.
6. Add it to the root registry.
7. Merge indexes only after each root is individually verified.

## Execution safety

For organizing files:

1. Build `family-move-plan.csv`.
2. Review it.
3. Copy to staging first.
4. Verify sample files and counts.
5. Only then consider moving originals.

Never use a destructive sync or move against cloud-drive roots until the copy
staging tree and manifest are verified.
