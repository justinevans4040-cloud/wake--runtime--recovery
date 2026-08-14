#!/usr/bin/env python3
"""Inspect a WAKE/ForgeFront SQLite catalog without sqlite3.exe."""

from __future__ import annotations

import argparse
import json
import sqlite3
from pathlib import Path


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("catalog", help="Path to the SQLite catalog.")
    args = parser.parse_args()

    catalog = Path(args.catalog)
    if not catalog.is_file():
        raise SystemExit(f"Catalog not found: {catalog}")

    con = sqlite3.connect(f"file:{catalog.resolve().as_posix()}?mode=ro", uri=True)
    con.row_factory = sqlite3.Row

    tables = [row["name"] for row in con.execute(
        "SELECT name FROM sqlite_master WHERE type='table' ORDER BY name"
    )]

    result: dict[str, object] = {
        "catalog": str(catalog),
        "size_bytes": catalog.stat().st_size,
        "tables": tables,
    }

    if "files" in tables:
        result["files_count"] = con.execute("SELECT COUNT(*) AS n FROM files").fetchone()["n"]
        result["files_columns"] = [
            {
                "cid": row["cid"],
                "name": row["name"],
                "type": row["type"],
                "notnull": row["notnull"],
                "pk": row["pk"],
            }
            for row in con.execute("PRAGMA table_info(files)")
        ]
        result["extension_top_25"] = [
            {"extension": row["extension"], "count": row["n"]}
            for row in con.execute(
                """
                SELECT COALESCE(NULLIF(extension, ''), '[none]') AS extension, COUNT(*) AS n
                FROM files
                GROUP BY COALESCE(NULLIF(extension, ''), '[none]')
                ORDER BY n DESC
                LIMIT 25
                """
            )
        ]
        if any(col["name"] == "path_class" for col in result["files_columns"]):
            result["path_class_counts"] = [
                {"path_class": row["path_class"], "count": row["n"]}
                for row in con.execute(
                    """
                    SELECT COALESCE(NULLIF(path_class, ''), '[none]') AS path_class, COUNT(*) AS n
                    FROM files
                    GROUP BY COALESCE(NULLIF(path_class, ''), '[none]')
                    ORDER BY n DESC
                    """
                )
            ]

    if "meta" in tables:
        result["meta"] = {
            row["key"]: row["value"]
            for row in con.execute("SELECT key, value FROM meta ORDER BY key")
        }

    con.close()
    print(json.dumps(result, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
