# Wipe Lenovo AFTER catalog is verified

**Do not wipe until Phase 1 shows `VERIFIED COMPLETE: True`.**

## 1. Confirm catalog

Open the newest folder under:

```text
C:\Users\Public\Documents\ForgeFront\LenovoCatalogs\
```

Check `VERIFICATION.txt` — must say:

```text
VERIFIED COMPLETE: True
```

Note the folder name and catalog SHA256 in that file.

## 2. Push catalogs off C: (before wipe)

Copy this entire tree to Ichabod:

```text
C:\Users\Public\Documents\ForgeFront\
```

Target on Dell:

```text
/mnt/storage/forgefront-vault/10_DATABASE/lenovo/
/mnt/storage/forgefront-vault/13_MANIFESTS/
```

From Lenovo (if SSH works):

```powershell
scp -r "C:\Users\Public\Documents\ForgeFront\LenovoCatalogs" the_founder@100.77.131.28:/mnt/storage/forgefront-vault/10_DATABASE/lenovo/
scp -r "C:\Users\Public\Documents\ForgeFront\DriveIndex" the_founder@100.77.131.28:/mnt/storage/forgefront-vault/10_DATABASE/lenovo-drive-index/
```

Or use rclone to `gdrive:LENOVO_ARCHIVE/CATALOGS/` if Dell unreachable.

## 3. Safe to delete from C:\Users\justi (after catalog + off-machine copy)

Use `family-move-plan.csv` and `TOP_WINS_*.csv` — do **not** guess.

Typical delete candidates (verify in catalog first):

- Duplicate Desktop scan folders (`WAKE_*_SCAN`, `WAKE_ARTIFACT_*`)
- `npm-cache`, `scoop` (reinstallable)
- Old zips already on Dell/Google Drive
- `Downloads` after catalog
- Empty `GoogleDrive` folder if synced to cloud
- Multiple Britt version folders — keep one canonical on Dell

**Never delete without matching SHA256 in catalog** — search catalog first.

## 4. Profile wipe options (pick one)

### A. Surgical (recommended today)

Delete bulk under `C:\Users\justi` using family-move-plan targets. Keep:

- `.ssh`, `.gitconfig`, `.cursor` (minimal)
- Active ForgeFront repo clones you name
- Nothing else until pulled from Ichabod

### B. Full profile reset

Windows Settings → Accounts → remove data for justi profile. **Only after step 2 copy to Dell.**

Reinstall: Cursor, git, Python, ForgeFront repos from GitHub.

## 5. After wipe — workflow

1. Search: Lenovo catalog sqlite OR Dell vault catalog
2. Need a file: pull from Ichabod path in catalog
3. New saves: `YYYY-MM-DD__project__what__vN` — no `New folder`, no `Copy of`

## 6. Naming law (forever)

```text
YYYY-MM-DD__project__what__vN
```

Examples:

- `2026-08-19__wakecodex__sales-hunter-profile__v1.json`
- `2026-08-19__forgefront__academy-blueprint__v2.docx`

Forbidden: `New folder`, `Copy of`, `Document1`, loose IP on Desktop.
