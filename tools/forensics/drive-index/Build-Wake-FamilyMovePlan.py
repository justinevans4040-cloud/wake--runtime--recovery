#!/usr/bin/env python3
"""
Build a family-folder move/copy plan from an existing WAKE/ForgeFront catalog.

Default behavior is plan-only:
  - reads the existing SQLite catalog
  - writes CSV manifests and a JSON summary
  - does not scan drives
  - does not move or copy payload files

Use --execute with --mode copy or --mode move only after reviewing the plan.
"""

from __future__ import annotations

import argparse
import csv
import json
import re
import shutil
import sqlite3
from collections import Counter
from pathlib import Path


CODE_EXT = {
    ".py", ".js", ".jsx", ".ts", ".tsx", ".html", ".css", ".scss", ".json",
    ".yaml", ".yml", ".xml", ".c", ".cpp", ".cs", ".java", ".go", ".rs",
    ".php", ".sh", ".ps1", ".bat", ".cmd", ".sql", ".toml", ".ini", ".cfg",
}
DOC_EXT = {".md", ".txt", ".pdf", ".doc", ".docx", ".rtf", ".odt"}
IMAGE_EXT = {
    ".png", ".jpg", ".jpeg", ".gif", ".webp", ".bmp", ".tif", ".tiff",
    ".ico", ".svg", ".heic", ".raw", ".psd",
}
VIDEO_EXT = {".mp4", ".mov", ".avi", ".mkv", ".wmv", ".webm", ".m4v", ".mpg", ".mpeg"}
AUDIO_EXT = {".mp3", ".wav", ".flac", ".aac", ".m4a", ".ogg", ".wma"}
SHEET_EXT = {".csv", ".tsv", ".xls", ".xlsx", ".ods"}
SLIDE_EXT = {".ppt", ".pptx", ".odp", ".key"}
ARCHIVE_EXT = {".zip", ".7z", ".rar", ".tar", ".gz", ".tgz", ".bz2", ".xz"}
INSTALL_EXT = {".exe", ".msi", ".msix", ".appx", ".appxbundle", ".apk", ".aab", ".dmg", ".pkg", ".deb", ".rpm"}
DB_EXT = {".db", ".sqlite", ".sqlite3", ".mdb", ".accdb"}

FAMILY_KEYWORDS = {
    "Agents": (
        "agent", "agents", "persona", "operator", "assistant", "prompt",
        "skill", "tool calling", "multi-agent", "autogen", "crewai", "langchain",
    ),
    "Engines": (
        "engine", "runtime", "core", "kernel", "orchestrator", "pipeline",
        "runner", "launcher", "scheduler", "daemon", "service", "wake engine",
    ),
    "Operational-Papers": (
        "ops", "operational", "runbook", "handoff", "incident", "sop",
        "policy", "readiness", "checklist", "recovery", "audit", "provenance",
    ),
    "Sales-Revenue": (
        "sales", "crm", "lead", "outreach", "revenue", "proposal", "booking",
        "payment", "stripe", "offer", "customer", "persona",
    ),
    "WAKE-ForgeFront-IP": (
        "wake", "forgefront", "athere", "titan", "miss vale", "odin",
        "lineforge", "terminal forge", "rack runner", "python pal",
    ),
}

VENDOR_MARKERS = (
    "/node_modules/", "/site-packages/", "/dist-packages/", "/.cache/",
    "/.npm/", "/.gradle/", "/.m2/", "/__pycache__/", "/.git/",
    "/appdata/local/packages/",
)


def parse_json_list(value: str | None) -> list[str]:
    if not value:
        return []
    try:
        parsed = json.loads(value)
        if isinstance(parsed, list):
            return [str(item) for item in parsed]
        return [str(parsed)]
    except Exception:
        return [value]


def safe_segment(value: str) -> str:
    value = value.strip().strip(".")
    value = re.sub(r'[<>:"/\\|?*\x00-\x1f]+', "_", value)
    value = re.sub(r"\s+", " ", value)
    return value[:120] or "_"


def classify(row: sqlite3.Row) -> tuple[str, str]:
    ext = (row["extension"] or "").lower()
    path = (row["path"] or "").replace("\\", "/")
    haystack = " ".join(
        [
            path,
            row["filename"] or "",
            row["html_title"] or "",
            row["headings"] or "",
            row["known_tags"] or "",
            row["package_ids"] or "",
            row["excerpt"] or "",
            row["detected_kind"] or "",
        ]
    ).lower()

    low_path = "/" + path.lower().strip("/")
    if any(marker in low_path for marker in VENDOR_MARKERS):
        vendor_hint = "Vendor/cache path"
    else:
        vendor_hint = ""

    known_tags = parse_json_list(row["known_tags"])
    if known_tags:
        return "WAKE-ForgeFront-IP", "Known catalog tags: " + "|".join(known_tags[:8])

    for family in ("WAKE-ForgeFront-IP", "Agents", "Engines", "Operational-Papers", "Sales-Revenue"):
        hits = [kw for kw in FAMILY_KEYWORDS[family] if kw in haystack]
        if hits:
            reason = "Keywords: " + "|".join(hits[:8])
            if vendor_hint:
                reason += "; " + vendor_hint
            return family, reason

    if ext in IMAGE_EXT:
        return "Images", "Extension family"
    if ext in VIDEO_EXT:
        return "Videos", "Extension family"
    if ext in AUDIO_EXT:
        return "Audio", "Extension family"
    if ext in SHEET_EXT:
        return "Spreadsheets", "Extension family"
    if ext in SLIDE_EXT:
        return "Slides", "Extension family"
    if ext in DOC_EXT:
        return "Documents", "Extension family"
    if ext in ARCHIVE_EXT or row["detected_kind"] == "ZIP_CONTAINER":
        return "Archives", "Extension/container family"
    if ext in INSTALL_EXT:
        return "Installers", "Extension family"
    if ext in DB_EXT or row["detected_kind"] == "SQLITE":
        return "Databases", "Extension/container family"
    if ext in CODE_EXT:
        return "Code", "Extension family"
    return "Other", "No configured match"


def unique_destination(destination_root: Path, family: str, row: sqlite3.Row, used: set[str]) -> Path:
    ext = (row["extension"] or "").lower()
    ext_folder = safe_segment(ext.lstrip(".") or "no-extension")
    family_folder = destination_root / safe_segment(family) / ext_folder

    name = row["filename"] or Path(row["path"] or "unnamed").name or "unnamed"
    name = safe_segment(name)
    target = family_folder / name
    key = str(target).lower()
    if key not in used:
        used.add(key)
        return target

    stem = Path(name).stem
    suffix = Path(name).suffix
    sha = (row["sha256"] or "")[:12]
    if sha:
        target = family_folder / f"{stem}__{sha}{suffix}"
        key = str(target).lower()
        if key not in used:
            used.add(key)
            return target

    index = 2
    while True:
        target = family_folder / f"{stem}__dup{index}{suffix}"
        key = str(target).lower()
        if key not in used:
            used.add(key)
            return target
        index += 1


def find_latest_catalog(base: Path) -> Path:
    patterns = ("justi_profile_catalog_*.sqlite", "justi_full_catalog.sqlite", "*catalog*.sqlite")
    found: dict[Path, None] = {}
    for pattern in patterns:
        for candidate in base.rglob(pattern):
            found[candidate] = None
    candidates = sorted(found.keys(), key=lambda p: p.stat().st_mtime, reverse=True)
    if not candidates:
        raise FileNotFoundError(f"No catalog SQLite file found under {base}")
    return candidates[0]


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--catalog", help="Existing WAKE/ForgeFront SQLite catalog.")
    parser.add_argument(
        "--catalog-base",
        default=r"C:\Users\Public\Documents\ForgeFront\LenovoCatalogs",
        help="Folder to search when --catalog is omitted.",
    )
    parser.add_argument("--destination", required=True, help="Destination family-folder root.")
    parser.add_argument("--output", default="wake-family-move-plan", help="Manifest output folder.")
    parser.add_argument("--execute", action="store_true", help="Actually copy/move files after writing plan.")
    parser.add_argument("--mode", choices=("copy", "move"), default="copy", help="Execution mode. Default: copy.")
    parser.add_argument("--limit", type=int, default=0, help="Optional row limit for testing.")
    parser.add_argument(
        "--path-class",
        default="",
        help="Optional catalog path_class filter, for example USERSPACE, VENDOR_CACHE, or GIT_METADATA.",
    )
    args = parser.parse_args()

    catalog = Path(args.catalog) if args.catalog else find_latest_catalog(Path(args.catalog_base))
    destination_root = Path(args.destination)
    output_root = Path(args.output)
    output_root.mkdir(parents=True, exist_ok=True)

    con = sqlite3.connect(f"file:{catalog.resolve().as_posix()}?mode=ro", uri=True)
    con.row_factory = sqlite3.Row
    source_row = con.execute("SELECT value FROM meta WHERE key='source'").fetchone()
    if not source_row:
        raise RuntimeError("Catalog does not contain meta.source")
    source_root = Path(source_row["value"])

    query = "SELECT * FROM files"
    query_params: list[str] = []
    if args.path_class:
        query += " WHERE path_class = ?"
        query_params.append(args.path_class)
    query += " ORDER BY id"
    if args.limit:
        query += f" LIMIT {int(args.limit)}"

    plan_path = output_root / "family-move-plan.csv"
    summary_path = output_root / "family-summary.json"
    errors_path = output_root / "execution-errors.csv"
    fields = [
        "id", "family", "reason", "source_path", "destination_path", "path",
        "filename", "extension", "size_bytes", "modified", "sha256",
        "detected_kind", "path_class",
    ]

    counts: Counter[str] = Counter()
    used_targets: set[str] = set()
    rows_written = 0
    errors: list[dict[str, str]] = []

    with plan_path.open("w", newline="", encoding="utf-8-sig") as f:
        writer = csv.DictWriter(f, fieldnames=fields)
        writer.writeheader()
        for row in con.execute(query, query_params):
            family, reason = classify(row)
            rel = Path(*(Path((row["path"] or "").replace("\\", "/")).parts))
            source_path = source_root / rel
            destination_path = unique_destination(destination_root, family, row, used_targets)
            writer.writerow(
                {
                    "id": row["id"],
                    "family": family,
                    "reason": reason,
                    "source_path": str(source_path),
                    "destination_path": str(destination_path),
                    "path": row["path"],
                    "filename": row["filename"],
                    "extension": row["extension"],
                    "size_bytes": row["size_bytes"],
                    "modified": row["modified"],
                    "sha256": row["sha256"],
                    "detected_kind": row["detected_kind"],
                    "path_class": row["path_class"],
                }
            )
            counts[family] += 1
            rows_written += 1

            if args.execute:
                try:
                    if not source_path.is_file():
                        raise FileNotFoundError(str(source_path))
                    destination_path.parent.mkdir(parents=True, exist_ok=True)
                    if args.mode == "copy":
                        shutil.copy2(source_path, destination_path)
                    else:
                        shutil.move(source_path, destination_path)
                except Exception as exc:
                    errors.append(
                        {
                            "id": str(row["id"]),
                            "source_path": str(source_path),
                            "destination_path": str(destination_path),
                            "error": str(exc),
                        }
                    )

    con.close()

    summary = {
        "catalog": str(catalog),
        "source_root": str(source_root),
        "destination_root": str(destination_root),
        "plan_path": str(plan_path),
        "rows_planned": rows_written,
        "path_class_filter": args.path_class or "ALL",
        "executed": bool(args.execute),
        "mode": args.mode if args.execute else "plan-only",
        "family_counts": dict(counts.most_common()),
        "execution_error_count": len(errors),
    }
    summary_path.write_text(json.dumps(summary, indent=2), encoding="utf-8")

    if errors:
        with errors_path.open("w", newline="", encoding="utf-8-sig") as f:
            writer = csv.DictWriter(f, fieldnames=["id", "source_path", "destination_path", "error"])
            writer.writeheader()
            writer.writerows(errors)

    print(json.dumps(summary, indent=2))
    return 1 if errors and args.execute else 0


if __name__ == "__main__":
    raise SystemExit(main())
