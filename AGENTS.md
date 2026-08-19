# Agents — wake--runtime--recovery

Read **README.md first**. The forensic scanner lives at `tools/forensics/`.

## Forensic scanner (canonical)

- **Shell + embedded Python:** `tools/forensics/forgefront_dell_forensic_scan.sh`
- **Lenovo launcher:** `tools/forensics/Run-LenovoExistingForensicScanner.ps1`
- **Public mirror:** `C:\Users\Public\Documents\ForgeFront\forensics\`
- **Catalog output:** `C:\Users\Public\Documents\ForgeFront\LenovoCatalogs\`

Never claim the scanner is "lost" without checking those four paths and this repo on GitHub.

## Operator control (HARD)

Justin runs scans and bulk moves. Agents prepare paths, docs, and commands — then **stop**.

Forbidden without explicit **go** in the current message:

- Starting `Run-LenovoExistingForensicScanner.ps1`
- Background robocopy / rclone / bulk delete
- Silent `/NFL /NDL` migrations with no visible window

Allowed: locate tools, update this repo, copy to Public mirror, write the exact command for Justin to run.
