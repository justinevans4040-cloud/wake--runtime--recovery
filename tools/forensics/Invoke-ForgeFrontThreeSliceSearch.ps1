[CmdletBinding()]
param(
    [string]$Catalog,
    [string]$OutputRoot,
    [string]$DellHost = "the_founder@100.77.131.28",
    [string]$DellVault = "/mnt/storage/forgefront-vault",
    [switch]$SkipDellComparison
)

$ErrorActionPreference = "Stop"
$CatalogBase = "C:\Users\Public\Documents\ForgeFront\LenovoCatalogs"

function Find-VerifiedCatalog {
    if ($Catalog) {
        if (-not (Test-Path -LiteralPath $Catalog -PathType Leaf)) {
            throw "Catalog does not exist: $Catalog"
        }
        return (Resolve-Path -LiteralPath $Catalog).Path
    }

    while ($true) {
        $Verified = Get-ChildItem -LiteralPath $CatalogBase -Filter "VERIFICATION.txt" -File -Recurse -ErrorAction SilentlyContinue |
            Sort-Object LastWriteTime -Descending |
            Where-Object { (Get-Content -LiteralPath $_.FullName -Raw) -match "VERIFIED COMPLETE:\s*True" } |
            Select-Object -First 1

        if ($Verified) {
            $Found = Get-ChildItem -LiteralPath $Verified.Directory.FullName -Filter "justi_profile_catalog_*.sqlite" -File |
                Sort-Object LastWriteTime -Descending |
                Select-Object -First 1
            if ($Found) { return $Found.FullName }
        }

        $Active = Get-ChildItem -LiteralPath $CatalogBase -Filter "justi_profile_catalog_*.sqlite" -File -Recurse -ErrorAction SilentlyContinue |
            Sort-Object LastWriteTime -Descending |
            Select-Object -First 1
        if ($Active) {
            Write-Host "Scanner still running. Current catalog: $($Active.FullName)"
        } else {
            Write-Host "Waiting for the Lenovo catalog to appear under $CatalogBase"
        }
        Start-Sleep -Seconds 60
    }
}

$Catalog = Find-VerifiedCatalog
$PythonCommand = $null
$PythonPrefix = @()
if (Get-Command py -ErrorAction SilentlyContinue) {
    $PythonCommand = "py"
    $PythonPrefix = @("-3")
} elseif (Get-Command python -ErrorAction SilentlyContinue) {
    $PythonCommand = "python"
} elseif (Get-Command python3 -ErrorAction SilentlyContinue) {
    $PythonCommand = "python3"
} else {
    throw "Python 3 was not found."
}

$Stamp = Get-Date -Format "yyyyMMdd-HHmmss"
if (-not $OutputRoot) {
    $OutputRoot = Join-Path (Split-Path -Parent $Catalog) "THREE_SLICE_SEARCH_$Stamp"
}
New-Item -ItemType Directory -Force -Path $OutputRoot | Out-Null
$Worker = Join-Path $OutputRoot "forgefront_three_slice_search.py"

@'
import argparse
import base64
import csv
import json
import os
import re
import sqlite3
import subprocess
import sys
from collections import Counter, defaultdict
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime
from pathlib import Path, PurePosixPath

VALID_HASH = re.compile(r"^[0-9a-fA-F]{64}$")
CODE_EXT = {".py", ".js", ".jsx", ".ts", ".tsx", ".java", ".kt", ".cs", ".go", ".rs", ".c", ".cpp", ".h", ".hpp", ".php", ".rb", ".swift", ".sql", ".html", ".css", ".scss"}
DOC_EXT = {".md", ".txt", ".doc", ".docx", ".pdf", ".rtf", ".odt", ".ppt", ".pptx", ".xls", ".xlsx", ".csv"}
ARCHIVE_EXT = {".zip", ".7z", ".rar", ".tar", ".tgz", ".gz", ".bz2", ".xz"}
MEDIA_EXT = {".png", ".jpg", ".jpeg", ".gif", ".webp", ".svg", ".mp3", ".wav", ".m4a", ".mp4", ".mov", ".avi", ".mkv"}
DB_EXT = {".db", ".sqlite", ".sqlite3", ".mdb", ".accdb"}
INSTALL_EXT = {".exe", ".msi", ".msix", ".appx", ".appxbundle", ".apk", ".aab", ".deb", ".rpm"}
SCRIPT_EXT = {".ps1", ".psm1", ".psd1", ".sh", ".bash", ".cmd", ".bat", ".vbs"}
CONFIG_NAMES = {
    "package.json", "pyproject.toml", "requirements.txt", "cargo.toml", "go.mod",
    "pom.xml", "build.gradle", "settings.gradle", "dockerfile", "docker-compose.yml",
    "docker-compose.yaml", "manifest.json", "appsettings.json", ".env", "agents.md",
    "system.md", "readme.md"
}
VENDOR_MARKERS = (
    "/node_modules/", "/site-packages/", "/dist-packages/", "/.cache/", "/.npm/",
    "/.gradle/", "/.m2/", "/__pycache__/", "/.git/", "/appdata/local/packages/"
)
BACKUP_MARKERS = re.compile(r"(?:^|[\\/_. -])(backup|bak|copy|old|archive|previous|v\d+|final\d*|new)(?:$|[\\/_. -])", re.I)
SIGNALS = {
    "FASTAPI": ("fastapi", "from fastapi", "import fastapi", "apirouter", "uvicorn", "@app.get", "@app.post", "openapi"),
    "SALES": ("sales", "sales engine", "sales pipeline", "lead generation", "lead scoring", "prospect", "outreach", "crm", "customer relationship", "conversion", "deal stage", "revenue", "commission", "cold email", "follow-up sequence", "salesforce", "hubspot", "apollo", "business development", "email campaign", "customer acquisition", "sales funnel", "proposal", "quote", "invoice", "pricing", "booking", "appointment", "merchant", "stripe", "payment"),
    "AGENTS": ("agent", "persona", "system prompt", "multi-agent", "autogen", "crewai", "langchain", "assistant instructions", "tool calling"),
    "ENGINES": ("engine", "runtime", "kernel", "orchestrator", "scheduler", "pipeline", "inference", "wake industrial core", "wake engine"),
    "APPS": ("electron", "react", "next.js", "vite", "android", "microsoft store", "appx", "msix", "package family", "application id", "main window"),
}
PRODUCT_TERMS = (
    "forgefront", "wake", "speakeasy", "python pal", "rack runner", "tom's internet guide",
    "toms internet guide", "odin lineforge", "miss vale", "athere", "aether mesh", "titan",
    "the britt", "terminal forge", "crave it create it", "respawn", "viral forge"
)
PROJECT_MARKERS = CONFIG_NAMES | {"setup.py", "manage.py", "main.py", "app.py", "index.html", "vite.config.ts", "next.config.js", "tsconfig.json", ".gitignore"}

FIELDS = [
    "slice", "id", "path", "sha256", "size_bytes", "modified", "extension", "detected_kind",
    "path_class", "category", "ip_score", "signals", "known_tags", "package_ids",
    "duplicate_count", "project_root", "backup_or_version", "top_win_rank", "top_win_reason",
    "content_bytes_searched", "content_search_status", "dell_match_count", "dell_sources"
]

ALL_NEEDLES = sorted({needle for needles in SIGNALS.values() for needle in needles} | set(PRODUCT_TERMS))
NEEDLE_BYTES = {
    needle: (needle.encode("utf-8"), needle.encode("utf-16le"), needle.encode("utf-16be"))
    for needle in ALL_NEEDLES
}

def connect_ro(db):
    return sqlite3.connect(f"file:{Path(db).resolve().as_posix()}?mode=ro", uri=True)

def clean_json(value):
    if not value:
        return []
    try:
        parsed = json.loads(value)
        return parsed if isinstance(parsed, list) else [str(parsed)]
    except Exception:
        return [str(value)]

def project_root(path, filename):
    p = PurePosixPath(path.replace("\\", "/"))
    parts = list(p.parts[:-1])
    stop = {"desktop", "documents", "downloads", "projects", "workspace", "workspaces", ".cursor"}
    for i, part in enumerate(parts):
        low = part.lower()
        if low == ".cursor" and i + 2 < len(parts) and parts[i + 1].lower() == "projects":
            return "/".join(parts[:i + 3])
        if low == "projects" and i + 1 < len(parts):
            return "/".join(parts[:i + 2])
        if low in stop and i + 1 < len(parts):
            return "/".join(parts[:i + 2])
    if len(parts) >= 2:
        return "/".join(parts[:2])
    return parts[0] if parts else "[profile-root]"

def deep_content_search(path, row):
    ext = (row["extension"] or "").lower()
    searchable = bool(row["is_text"]) or ext in CODE_EXT or ext in SCRIPT_EXT or ext == ".py"
    if not searchable:
        return 0, "NOT_TEXT_OR_CODE", set()
    if not path.is_file():
        return 0, "READ_ERROR: source file missing", set()
    found = set()
    searched = 0
    overlap = b""
    try:
        with path.open("rb") as f:
            while True:
                chunk = f.read(1024 * 1024)
                if not chunk:
                    break
                searched += len(chunk)
                probe = (overlap + chunk).lower()
                for needle, encodings in NEEDLE_BYTES.items():
                    if needle not in found and any(encoded.lower() in probe for encoded in encodings):
                        found.add(needle)
                overlap = probe[-512:]
        return searched, "FULL_CONTENT_READ", found
    except Exception as e:
        return searched, "READ_ERROR: " + str(e)[:300], found

def classify(row, duplicate_count, deep_hits):
    path = (row["path"] or "").replace("\\", "/")
    low_path = "/" + path.lower().strip("/")
    filename = (row["filename"] or "").lower()
    ext = (row["extension"] or "").lower()
    text = " ".join([
        path, row["html_title"] or "", row["headings"] or "", row["known_tags"] or "",
        row["package_ids"] or "", row["excerpt"] or ""
    ]).lower()
    signals = []
    score = 0
    vendor = row["path_class"] in ("VENDOR_CACHE", "GIT_METADATA") or any(x in low_path for x in VENDOR_MARKERS)
    tags = clean_json(row["known_tags"])

    if tags:
        score += 45
        signals.append("KNOWN_IP:" + "|".join(tags[:8]))
    products = sorted({term for term in PRODUCT_TERMS if term in text or term in deep_hits})
    if products:
        score += min(40, 12 + 5 * len(products))
        signals.append("PRODUCT_CONTENT:" + "|".join(products[:8]))

    signal_hits = {}
    for category, needles in SIGNALS.items():
        hits = sorted({needle for needle in needles if needle in text or needle in deep_hits})
        if hits:
            signal_hits[category] = hits
            score += min(32, 10 + 4 * len(hits))
            signals.append(category + ":" + "|".join(hits[:6]))

    if filename in PROJECT_MARKERS:
        score += 24
        signals.append("PROJECT_MARKER:" + filename)
    if ext in CODE_EXT:
        score += 18
        signals.append("SOURCE_CODE")
    if row["generic_name"]:
        score += 8
        signals.append("GENERIC_NAME_CONTENT_CHECKED")
    if duplicate_count > 1:
        signals.append(f"EXACT_DUPLICATES:{duplicate_count}")
    if row["sqlite_tables"] and row["sqlite_tables"] != "[]":
        score += 12
        signals.append("SQLITE_SCHEMA_PRESENT")

    if vendor:
        score -= 45
        signals.append("VENDOR_OR_METADATA")
    else:
        score += 10
        signals.append("USERSPACE")

    top_reasons = []
    if "FASTAPI" in signal_hits:
        top_reasons.append("FASTAPI")
    if "SALES" in signal_hits:
        top_reasons.append("SALES")
    if "AGENTS" in signal_hits:
        top_reasons.append("AGENT")
    if ext == ".py":
        score += 20
        signals.append("PYTHON_SOURCE")
        top_reasons.append("PYTHON")

    if "FASTAPI" in signal_hits:
        category = "FASTAPI"
    elif "SALES" in signal_hits:
        category = "SALES"
    elif "AGENTS" in signal_hits:
        category = "AGENTS"
    elif "ENGINES" in signal_hits:
        category = "ENGINES"
    elif "APPS" in signal_hits:
        category = "APPS"
    elif ext in SCRIPT_EXT:
        category = "SCRIPTS"
    elif filename in CONFIG_NAMES or ext in {".json", ".yaml", ".yml", ".toml", ".xml", ".ini", ".cfg", ".conf"}:
        category = "CONFIG"
    elif ext in CODE_EXT:
        category = "CODE_REPOS"
    elif ext in DOC_EXT:
        category = "DOCUMENTS"
    elif ext in ARCHIVE_EXT or row["detected_kind"] == "ZIP_CONTAINER":
        category = "ARCHIVES"
    elif ext in DB_EXT or row["detected_kind"] == "SQLITE":
        category = "DATABASES"
    elif ext in INSTALL_EXT:
        category = "INSTALLERS"
    elif ext in MEDIA_EXT:
        category = "MEDIA"
    else:
        category = "UNKNOWN"

    rank = 1 if "FASTAPI" in top_reasons else 2 if "SALES" in top_reasons else 3 if "AGENT" in top_reasons else 4 if "PYTHON" in top_reasons else 99
    return category, max(0, score), ";".join(signals), project_root(path, filename), bool(BACKUP_MARKERS.search(path)), rank, "|".join(top_reasons)

def csv_write(path, rows, fields):
    with open(path, "w", newline="", encoding="utf-8-sig") as f:
        w = csv.DictWriter(f, fieldnames=fields, extrasaction="ignore")
        w.writeheader()
        w.writerows(rows)

def remote_compare(host, vault, hashes):
    remote = r'''
import glob, json, os, re, sqlite3, sys
vault = sys.argv[1]
wanted = {x.strip().lower() for x in sys.stdin if re.fullmatch(r"[0-9a-fA-F]{64}\n?", x)}
seen = set()
def emit(h, source, path):
    key = (h, source, path)
    if key not in seen:
        seen.add(key)
        print(json.dumps({"sha256": h, "source": source, "path": path}, ensure_ascii=False))
for db in sorted(glob.glob(os.path.join(vault, "10_DATABASE", "*.sqlite"))):
    try:
        con = sqlite3.connect("file:" + db + "?mode=ro", uri=True)
        cols = {r[1] for r in con.execute("PRAGMA table_info(files)")}
        if "sha256" not in cols:
            con.close(); continue
        path_col = "path" if "path" in cols else "filename" if "filename" in cols else None
        hs = sorted(wanted)
        for i in range(0, len(hs), 800):
            batch = hs[i:i+800]
            sql = "SELECT sha256" + (", " + path_col if path_col else "") + " FROM files WHERE lower(sha256) IN (" + ",".join("?" for _ in batch) + ")"
            for row in con.execute(sql, batch):
                emit(row[0].lower(), db, str(row[1]) if len(row) > 1 else "")
        con.close()
    except Exception as e:
        print(json.dumps({"warning": db + ": " + str(e)}), file=sys.stderr)
hash_re = re.compile(r"(?i)\b[0-9a-f]{64}\b")
for root, dirs, files in os.walk(vault):
    for name in files:
        upper = name.upper()
        if "SHA256" not in upper or "MANIFEST" not in upper:
            continue
        fn = os.path.join(root, name)
        try:
            with open(fn, "r", encoding="utf-8", errors="ignore") as f:
                for line in f:
                    for h in hash_re.findall(line):
                        h = h.lower()
                        if h in wanted:
                            emit(h, fn, line.strip()[:2000])
        except Exception as e:
            print(json.dumps({"warning": fn + ": " + str(e)}), file=sys.stderr)
'''
    encoded = base64.b64encode(remote.encode("utf-8")).decode("ascii")
    command = "python3 -c \"import base64;exec(base64.b64decode('" + encoded + "'))\" " + vault
    proc = subprocess.run(
        ["ssh", "-o", "BatchMode=yes", "-o", "ConnectTimeout=12", host, command],
        input="\n".join(sorted(hashes)) + "\n", text=True, capture_output=True
    )
    if proc.returncode != 0:
        raise RuntimeError(proc.stderr.strip() or f"ssh exited {proc.returncode}")
    matches = []
    for line in proc.stdout.splitlines():
        try:
            item = json.loads(line)
            if "sha256" in item:
                matches.append(item)
        except Exception:
            pass
    return matches, proc.stderr.strip()

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("catalog")
    ap.add_argument("output")
    ap.add_argument("dell_host")
    ap.add_argument("dell_vault")
    ap.add_argument("--skip-dell", action="store_true")
    args = ap.parse_args()
    out = Path(args.output)
    out.mkdir(parents=True, exist_ok=True)

    con = connect_ro(args.catalog)
    con.row_factory = sqlite3.Row
    total = con.execute("SELECT COUNT(*) FROM files").fetchone()[0]
    if total == 0:
        raise SystemExit("Catalog contains zero files")
    duplicate_counts = {
        r[0]: r[1] for r in con.execute("SELECT sha256, COUNT(*) FROM files WHERE length(sha256)=64 GROUP BY sha256")
    }
    ids = [r[0] for r in con.execute("SELECT id FROM files ORDER BY id")]
    source_row = con.execute("SELECT value FROM meta WHERE key='source'").fetchone()
    con.close()
    if not source_row or not source_row[0]:
        raise SystemExit("Catalog does not contain its source root")
    source_root = Path(source_row[0])
    if not source_root.is_dir():
        raise SystemExit(f"Catalog source root is unavailable: {source_root}")
    chunks = [ids[i * total // 3:(i + 1) * total // 3] for i in range(3)]

    def work(index, chunk):
        db = connect_ro(args.catalog)
        db.row_factory = sqlite3.Row
        rows = []
        for start in range(0, len(chunk), 800):
            batch = chunk[start:start + 800]
            q = "SELECT * FROM files WHERE id IN (" + ",".join("?" for _ in batch) + ") ORDER BY id"
            for raw in db.execute(q, batch):
                row = dict(raw)
                dup = duplicate_counts.get(row.get("sha256"), 0)
                relative = PurePosixPath((row["path"] or "").replace("\\", "/"))
                source_path = source_root.joinpath(*relative.parts)
                searched_bytes, search_status, deep_hits = deep_content_search(source_path, row)
                category, score, signals, root, backup, top_rank, top_reason = classify(row, dup, deep_hits)
                rows.append({
                    "slice": index + 1, "id": row["id"], "path": row["path"], "sha256": row["sha256"],
                    "size_bytes": row["size_bytes"], "modified": row["modified"], "extension": row["extension"],
                    "detected_kind": row["detected_kind"], "path_class": row["path_class"], "category": category,
                    "ip_score": score, "signals": signals, "known_tags": "|".join(clean_json(row["known_tags"])),
                    "package_ids": "|".join(clean_json(row["package_ids"])), "duplicate_count": dup,
                    "project_root": root, "backup_or_version": backup, "top_win_rank": top_rank,
                    "top_win_reason": top_reason, "content_bytes_searched": searched_bytes,
                    "content_search_status": search_status, "dell_match_count": 0, "dell_sources": ""
                })
        db.close()
        csv_write(out / f"SLICE_{index + 1}_SEARCH.csv", rows, FIELDS)
        return rows

    with ThreadPoolExecutor(max_workers=3) as pool:
        parts = list(pool.map(lambda x: work(*x), enumerate(chunks)))
    rows = sorted([r for part in parts for r in part], key=lambda r: r["id"])
    if len(rows) != total or len({r["id"] for r in rows}) != total:
        raise SystemExit(f"Three-slice coverage failure: catalog={total} searched={len(rows)} unique={len({r['id'] for r in rows})}")

    valid_hashes = {r["sha256"].lower() for r in rows if r["sha256"] and VALID_HASH.fullmatch(r["sha256"])}
    match_map = defaultdict(list)
    dell_ok = False
    dell_status = "SKIPPED BY REQUEST" if args.skip_dell else "NOT RUN"
    if not args.skip_dell:
        try:
            matches, warnings = remote_compare(args.dell_host, args.dell_vault, valid_hashes)
            for m in matches:
                match_map[m["sha256"].lower()].append(f"{m['source']}::{m['path']}")
            dell_ok = True
            dell_status = f"COMPLETE; {len(matches)} reference matches; {len(match_map)} Lenovo hashes matched"
            if warnings:
                dell_status += "; remote warnings recorded"
                (out / "DELL_REMOTE_WARNINGS.txt").write_text(warnings + "\n", encoding="utf-8")
        except Exception as e:
            dell_status = "FAILED: " + str(e)

    for row in rows:
        refs = sorted(set(match_map.get((row["sha256"] or "").lower(), [])))
        row["dell_match_count"] = len(refs)
        row["dell_sources"] = " | ".join(refs[:20])

    csv_write(out / "ALL_FILES_SEARCHED.csv", rows, FIELDS)
    candidates = sorted(
        [r for r in rows if r["ip_score"] >= 25 or r["known_tags"] or r["dell_match_count"]],
        key=lambda r: (-int(r["dell_match_count"] > 0), -r["ip_score"], r["path"].lower())
    )
    csv_write(out / "BURIED_IP_CANDIDATES.csv", candidates, FIELDS)
    top_wins = sorted(
        [r for r in rows if r["top_win_rank"] < 99 and r["path_class"] == "USERSPACE"],
        key=lambda r: (r["top_win_rank"], -r["ip_score"], -int(r["dell_match_count"] > 0), r["path"].lower())
    )
    csv_write(out / "TOP_WINS_FASTAPI_SALES_AGENTS_PYTHON.csv", top_wins, FIELDS)

    duplicate_rows = [r for r in rows if r["duplicate_count"] > 1]
    csv_write(out / "EXACT_DUPLICATE_FILES.csv", duplicate_rows, FIELDS)

    projects = defaultdict(lambda: {"files": 0, "bytes": 0, "score": 0, "categories": Counter(), "tags": set(), "latest": "", "backups": 0, "dell": 0})
    for r in rows:
        p = projects[r["project_root"]]
        p["files"] += 1
        p["bytes"] += int(r["size_bytes"] or 0)
        p["score"] = max(p["score"], r["ip_score"])
        p["categories"][r["category"]] += 1
        p["tags"].update(x for x in r["known_tags"].split("|") if x)
        p["latest"] = max(p["latest"], r["modified"] or "")
        p["backups"] += int(bool(r["backup_or_version"]))
        p["dell"] += int(bool(r["dell_match_count"]))
    project_rows = []
    for root, p in projects.items():
        project_rows.append({
            "project_root": root, "file_count": p["files"], "total_bytes": p["bytes"],
            "highest_ip_score": p["score"], "categories": "|".join(f"{k}:{v}" for k, v in p["categories"].most_common()),
            "known_tags": "|".join(sorted(p["tags"])), "latest_modified": p["latest"],
            "backup_or_version_files": p["backups"], "files_matching_dell": p["dell"]
        })
    project_rows.sort(key=lambda r: (-r["files_matching_dell"], -r["highest_ip_score"], -r["file_count"], r["project_root"].lower()))
    csv_write(out / "PROJECT_CLUSTERS.csv", project_rows, ["project_root", "file_count", "total_bytes", "highest_ip_score", "categories", "known_tags", "latest_modified", "backup_or_version_files", "files_matching_dell"])

    category_counts = Counter(r["category"] for r in rows)
    content_targets = [r for r in rows if r["content_search_status"] != "NOT_TEXT_OR_CODE"]
    content_failures = [r for r in content_targets if r["content_search_status"] != "FULL_CONTENT_READ"]
    csv_write(out / "CONTENT_READ_ERRORS.csv", content_failures, FIELDS)
    summary = [
        "FORGEFRONT THREE-SLICE LENOVO CATALOG SEARCH",
        "==============================================",
        f"Completed: {datetime.now().isoformat()}",
        f"Catalog: {args.catalog}",
        f"Catalog rows: {total}",
        f"Slice 1 rows: {len(parts[0])}",
        f"Slice 2 rows: {len(parts[1])}",
        f"Slice 3 rows: {len(parts[2])}",
        f"Unique rows searched: {len({r['id'] for r in rows})}",
        f"Exact duplicate files: {len(duplicate_rows)}",
        f"Buried-IP candidates: {len(candidates)}",
        f"Top wins (FastAPI, sales, agents, Python): {len(top_wins)}",
        f"Project clusters: {len(project_rows)}",
        f"Full-content search targets: {len(content_targets)}",
        f"Full-content search failures: {len(content_failures)}",
        f"Full-content bytes searched: {sum(r['content_bytes_searched'] for r in rows)}",
        f"Dell Vault: {args.dell_vault}",
        f"Dell comparison: {dell_status}",
        f"Payload files copied: 0",
        f"Original files moved: 0",
        f"THREE-SLICE COVERAGE VERIFIED: {len(rows) == total and len({r['id'] for r in rows}) == total}",
        f"FULL-CONTENT SEARCH VERIFIED: {len(content_failures) == 0}",
        f"DELL COMPARISON COMPLETE: {dell_ok}",
        "",
        "CATEGORY COUNTS",
    ] + [f"{k}: {v}" for k, v in category_counts.most_common()]
    (out / "THREE_SLICE_SUMMARY.txt").write_text("\n".join(summary) + "\n", encoding="utf-8")
    print("\n".join(summary))

if __name__ == "__main__":
    main()
'@ | Set-Content -LiteralPath $Worker -Encoding UTF8

$Arguments = @($Catalog, $OutputRoot, $DellHost, $DellVault)
if ($SkipDellComparison) { $Arguments += "--skip-dell" }

Write-Host "FORGEFRONT THREE-SLICE SEARCH"
Write-Host "Catalog: $Catalog"
Write-Host "Output:  $OutputRoot"
Write-Host "Slices:  3 parallel, balanced, non-overlapping"
Write-Host "Payload copies: none"
Write-Host ""

& $PythonCommand @PythonPrefix $Worker @Arguments
if ($LASTEXITCODE -ne 0) {
    throw "Three-slice search failed with exit code $LASTEXITCODE"
}

$Summary = Join-Path $OutputRoot "THREE_SLICE_SUMMARY.txt"
if (-not (Test-Path -LiteralPath $Summary -PathType Leaf)) {
    throw "Search ended without its verification summary."
}
Get-Content -LiteralPath $Summary
Start-Process explorer.exe $OutputRoot
