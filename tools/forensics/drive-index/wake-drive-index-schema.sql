-- WAKE multi-root drive index template.
-- This schema is for the merged index and new per-root catalogs.
-- Existing catalogs can be imported into this shape.

PRAGMA journal_mode = WAL;
PRAGMA synchronous = NORMAL;

CREATE TABLE IF NOT EXISTS roots (
  root_id TEXT PRIMARY KEY,
  source_root TEXT NOT NULL,
  catalog_path TEXT,
  scan_started TEXT,
  scan_completed TEXT,
  scanner_name TEXT,
  scanner_version TEXT,
  file_count INTEGER,
  fully_hashed_count INTEGER,
  hash_failure_count INTEGER,
  enumeration_error_count INTEGER,
  payload_files_copied INTEGER NOT NULL DEFAULT 0,
  original_files_moved INTEGER NOT NULL DEFAULT 0,
  verification_status TEXT NOT NULL DEFAULT 'PENDING',
  notes TEXT
);

CREATE TABLE IF NOT EXISTS files (
  global_id INTEGER PRIMARY KEY,
  root_id TEXT NOT NULL,
  source_root TEXT NOT NULL,
  relative_path TEXT NOT NULL,
  full_path TEXT NOT NULL,
  parent TEXT,
  filename TEXT,
  extension TEXT,
  size_bytes INTEGER,
  modified TEXT,
  created TEXT,
  sha256 TEXT,
  read_status TEXT,
  detected_kind TEXT,
  path_class TEXT,
  family TEXT,
  family_reason TEXT,
  generic_name INTEGER,
  is_text INTEGER,
  html_title TEXT,
  headings TEXT,
  known_tags TEXT,
  urls TEXT,
  domains TEXT,
  package_ids TEXT,
  sqlite_tables TEXT,
  excerpt TEXT,
  imported_from_catalog TEXT,
  imported_row_id INTEGER,
  FOREIGN KEY(root_id) REFERENCES roots(root_id),
  UNIQUE(root_id, relative_path)
);

CREATE INDEX IF NOT EXISTS idx_files_root ON files(root_id);
CREATE INDEX IF NOT EXISTS idx_files_sha256 ON files(sha256);
CREATE INDEX IF NOT EXISTS idx_files_extension ON files(extension);
CREATE INDEX IF NOT EXISTS idx_files_family ON files(family);
CREATE INDEX IF NOT EXISTS idx_files_filename ON files(filename);
CREATE INDEX IF NOT EXISTS idx_files_path_class ON files(path_class);

CREATE TABLE IF NOT EXISTS exact_duplicates (
  sha256 TEXT NOT NULL,
  file_count INTEGER NOT NULL,
  total_bytes INTEGER,
  roots TEXT,
  PRIMARY KEY (sha256)
);

CREATE TABLE IF NOT EXISTS family_move_plan (
  plan_id INTEGER PRIMARY KEY,
  root_id TEXT NOT NULL,
  source_path TEXT NOT NULL,
  destination_path TEXT NOT NULL,
  family TEXT NOT NULL,
  mode TEXT NOT NULL DEFAULT 'copy',
  status TEXT NOT NULL DEFAULT 'PLANNED',
  sha256 TEXT,
  size_bytes INTEGER,
  reason TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  executed_at TEXT
);

CREATE VIEW IF NOT EXISTS v_family_counts AS
SELECT family, COUNT(*) AS file_count, SUM(size_bytes) AS total_bytes
FROM files
GROUP BY family
ORDER BY file_count DESC;

CREATE VIEW IF NOT EXISTS v_root_counts AS
SELECT root_id, COUNT(*) AS file_count, SUM(size_bytes) AS total_bytes
FROM files
GROUP BY root_id
ORDER BY file_count DESC;

CREATE VIEW IF NOT EXISTS v_duplicate_files AS
SELECT sha256, COUNT(*) AS file_count, SUM(size_bytes) AS total_bytes
FROM files
WHERE sha256 IS NOT NULL AND length(sha256) = 64
GROUP BY sha256
HAVING COUNT(*) > 1
ORDER BY file_count DESC;
