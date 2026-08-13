#!/usr/bin/env bash
set -euo pipefail

VAULT="/mnt/storage/forgefront-vault"
SOURCE="$VAULT/12_BACKUPS/ichabodcrane-ssd-20260807-175748/root/home/the_founder"
PYFILE="$VAULT/13_MANIFESTS/dell_forensic_scanner_v1.py"
DB="$VAULT/10_DATABASE/dell_forensic_catalog_20260807.sqlite"
REPORT="$VAULT/11_REPORTS/dell_forensic_scan_20260807.txt"
LOG="$VAULT/11_REPORTS/dell_forensic_scan_20260807.log"
UNIT="forgefront-dell-forensic-scan-20260807"

mkdir -p "$VAULT/10_DATABASE" "$VAULT/11_REPORTS" "$VAULT/13_MANIFESTS"

cat > "$PYFILE" <<'PY'
import os, re, sys, json, time, hashlib, sqlite3, zipfile, tarfile
from pathlib import Path
from datetime import datetime
from collections import Counter

SOURCE = Path(sys.argv[1])
DB = Path(sys.argv[2])
REPORT = Path(sys.argv[3])
LOG = Path(sys.argv[4])

MAX_TEXT_READ = 2 * 1024 * 1024
MAX_EXCERPT = 12000
MAX_ARCHIVE_ENTRIES = 1500

GENERIC_NAMES = {
    "index.html","index.htm","app.js","main.js","script.js","server.js",
    "app.py","main.py","server.py","run.py","index.js","index.ts",
    "main.ts","app.ts","app.tsx","app.jsx","main.tsx","main.jsx",
    "readme.md","readme.txt","package.json","manifest.json","config.json",
    "settings.json","tasks.json","system.md","agents.md","dockerfile",
    "docker-compose.yml","docker-compose.yaml","requirements.txt",
    "pyproject.toml","build.gradle","settings.gradle","pom.xml",
    "database.db","data.db","app.db","main.css","style.css","styles.css",
    "notes.txt","todo.txt","backup.zip","project.zip"
}

VENDOR_MARKERS = (
    "/node_modules/","/.cache/","/.npm/","/.cargo/","/site-packages/",
    "/dist-packages/","/__pycache__/","/.gradle/","/.m2/",
    "/.vscode-server/","/.local/share/trash/"
)

KNOWN_TAGS = {
    "SPEAKEASY": ["speakeasy","speak easy","com.wakeforged.speakeasy","com.wakecodex.speakeasy"],
    "PYTHON_PAL": ["python pal","python-pal","python_pal"],
    "TOMS_TECH_COACH": ["tom's tech","toms tech","tom tech coach","tom's internet guide","toms-guide"],
    "WAKE_ENGINE": ["wake engine","wake-engine","wake_engine"],
    "WAKE": ["wakeforged","wake forged","wake systems","wake command"],
    "FORGEFRONT": ["forgefront","forge front","forgefront systems"],
    "ODIN_LINEFORGE": ["odin lineforge","lineforge","odin's eye","odins eye"],
    "MISS_VALE": ["miss vale","miss-vale","miss_vale"],
    "ATHERE": ["athere","athere mesh","athere titan"],
    "AETHER": ["aether mesh","aether"],
    "TITAN": ["athere titan","titan agent","titan engine"],
    "RACK_RUNNER": ["rack runner","rack-runner","rack_runner"],
    "TERMINAL_FORGE": ["terminal forge","terminal-forge","terminal_forge"],
    "RESPAWN": ["respawn academy","respawnacademy","respawn"],
    "NYX": ["nyx"],
    "VIRAL_FORGE": ["viral forge","viral-forge","viral_forge"],
    "NEXUS": ["nexus ai","nexus agent"],
}

URL_RE = re.compile(r'https?://[^\s"\'<>]+', re.I)
DOMAIN_RE = re.compile(r'\b(?:[a-z0-9-]+\.)+(?:com|net|org|io|ai|app|dev|cloud|co)\b', re.I)
PACKAGE_RE = re.compile(r'\b(?:com|org|io|ai|net)\.[A-Za-z0-9_.-]{3,}\b')
TITLE_RE = re.compile(r'<title[^>]*>(.*?)</title>', re.I | re.S)
HEAD_RE = re.compile(r'<h[1-3][^>]*>(.*?)</h[1-3]>', re.I | re.S)
TAG_RE = re.compile(r'<[^>]+>')
WS_RE = re.compile(r'\s+')

def log(msg):
    line = f"[{datetime.now().isoformat(timespec='seconds')}] {msg}"
    print(line, flush=True)
    with LOG.open("a", encoding="utf-8") as f:
        f.write(line + "\n")

def sha256_file(path):
    h = hashlib.sha256()
    try:
        with open(path, "rb") as f:
            while True:
                b = f.read(1024 * 1024)
                if not b:
                    break
                h.update(b)
        return h.hexdigest()
    except Exception as e:
        return "ERROR:" + str(e)[:180]

def classify_path(rel):
    s = "/" + str(rel).lower().replace("\\","/")
    if "/.git/" in s:
        return "GIT_METADATA"
    if any(x in s for x in VENDOR_MARKERS):
        return "VENDOR_CACHE"
    return "USERSPACE"

def sniff(data, ext):
    if data.startswith(b"\x7fELF"): return "ELF_BINARY"
    if data.startswith(b"PK\x03\x04"): return "ZIP_CONTAINER"
    if data.startswith(b"%PDF"): return "PDF"
    if data.startswith(b"\x89PNG"): return "PNG"
    if data.startswith(b"\xff\xd8\xff"): return "JPEG"
    if data.startswith(b"SQLite format 3\x00"): return "SQLITE"
    if data.startswith(b"#!"): return "SCRIPT"
    if ext in {".html",".htm"}: return "HTML"
    if ext in {".js",".jsx",".ts",".tsx",".py",".ps1",".sh",".bash",".css",".scss",
               ".json",".yaml",".yml",".toml",".xml",".md",".txt",".sql",".java",
               ".kt",".c",".cpp",".h",".hpp",".cs",".go",".rs",".php",".rb",".swift"}:
        return "TEXT_CODE"
    return "UNKNOWN"

def decode_text(data):
    if not data:
        return ""
    if b"\x00" in data[:8192]:
        try:
            return data.decode("utf-16")
        except Exception:
            return ""
    text = data.decode("utf-8", errors="ignore")
    sample = text[:10000]
    if not sample:
        return ""
    printable = sum(1 for c in sample if c.isprintable() or c in "\r\n\t")
    return text if printable / max(1, len(sample)) >= 0.82 else ""

def clean_html(s):
    return WS_RE.sub(" ", TAG_RE.sub(" ", s).replace("&nbsp;", " ")).strip()

def analyze_text(text, ext):
    low = text.lower()
    tags = [tag for tag, needles in KNOWN_TAGS.items() if any(n in low for n in needles)]
    urls = sorted(set(URL_RE.findall(text)))[:40]
    domains = sorted(set(DOMAIN_RE.findall(text)))[:40]
    packages = sorted(set(PACKAGE_RE.findall(text)))[:40]
    title, headings = "", []
    if ext in {".html",".htm"} or "<html" in low[:5000]:
        m = TITLE_RE.search(text)
        if m:
            title = clean_html(m.group(1))[:500]
        headings = [clean_html(x)[:300] for x in HEAD_RE.findall(text)[:15]]
    return tags, urls, domains, packages, title, headings

def zip_info(path):
    names, embedded = [], []
    try:
        with zipfile.ZipFile(path) as z:
            allnames = z.namelist()
            names = allnames[:MAX_ARCHIVE_ENTRIES]
            interesting = []
            ext = path.suffix.lower()
            if ext == ".docx":
                interesting = ["word/document.xml"]
            elif ext == ".xlsx":
                interesting = ["xl/sharedStrings.xml"]
            elif ext == ".pptx":
                interesting = [n for n in allnames if n.startswith("ppt/slides/") and n.endswith(".xml")][:75]
            else:
                interesting = [n for n in allnames if Path(n).name.lower() in GENERIC_NAMES][:100]
            for n in interesting:
                try:
                    s = z.read(n).decode("utf-8", errors="ignore")
                    s = clean_html(s)
                    if s:
                        embedded.append(s[:15000])
                except Exception:
                    pass
    except Exception:
        pass
    return names, "\n".join(embedded)

def tar_info(path):
    names = []
    try:
        with tarfile.open(path, "r:*") as t:
            for i, m in enumerate(t):
                if i >= MAX_ARCHIVE_ENTRIES:
                    break
                names.append(m.name)
    except Exception:
        pass
    return names

def sqlite_tables(path):
    try:
        uri = "file:" + str(path) + "?mode=ro"
        c = sqlite3.connect(uri, uri=True)
        rows = [r[0] for r in c.execute(
            "SELECT name FROM sqlite_master WHERE type IN ('table','view') ORDER BY name LIMIT 250"
        )]
        c.close()
        return rows
    except Exception:
        return []

if not SOURCE.exists():
    raise SystemExit(f"Source missing: {SOURCE}")

if DB.exists():
    DB.unlink()

con = sqlite3.connect(DB)
con.execute("PRAGMA journal_mode=WAL")
con.execute("PRAGMA synchronous=NORMAL")
con.executescript("""
CREATE TABLE meta(key TEXT PRIMARY KEY,value TEXT);
CREATE TABLE files(
 id INTEGER PRIMARY KEY,
 path TEXT UNIQUE NOT NULL,
 parent TEXT, filename TEXT, extension TEXT,
 size_bytes INTEGER, modified TEXT, sha256 TEXT,
 detected_kind TEXT, path_class TEXT,
 generic_name INTEGER, is_text INTEGER,
 html_title TEXT, headings TEXT, known_tags TEXT,
 urls TEXT, domains TEXT, package_ids TEXT,
 sqlite_tables TEXT, excerpt TEXT
);
CREATE TABLE archive_entries(
 file_id INTEGER,
 entry_name TEXT,
 FOREIGN KEY(file_id) REFERENCES files(id)
);
CREATE INDEX idx_files_sha ON files(sha256);
CREATE INDEX idx_files_name ON files(filename);
CREATE INDEX idx_files_generic ON files(generic_name);
CREATE INDEX idx_files_class ON files(path_class);
""")

try:
    con.execute("""CREATE VIRTUAL TABLE file_search USING fts5(
        path,html_title,headings,known_tags,urls,domains,package_ids,excerpt
    )""")
    have_fts = True
except Exception:
    have_fts = False

for k,v in {
    "source": str(SOURCE),
    "created": datetime.now().isoformat(),
    "method": "content-aware-preserved-home-forensic-scan",
    "fts5": str(have_fts),
}.items():
    con.execute("INSERT INTO meta VALUES (?,?)",(k,v))

stats = Counter()
started = time.time()
LOG.unlink(missing_ok=True)
log(f"START source={SOURCE}")

for dirpath, dirnames, filenames in os.walk(SOURCE, followlinks=False):
    dp = Path(dirpath)
    for filename in filenames:
        path = dp / filename
        try:
            if path.is_symlink() or not path.is_file():
                stats["skipped"] += 1
                continue
            rel = path.relative_to(SOURCE)
            st = path.stat()
            ext = path.suffix.lower()
            generic = int(filename.lower() in GENERIC_NAMES)
            pclass = classify_path(rel)

            with open(path, "rb") as f:
                data = f.read(MAX_TEXT_READ)

            kind = sniff(data, ext)
            text = decode_text(data)
            archive_names, embedded = [], ""

            if zipfile.is_zipfile(path):
                archive_names, embedded = zip_info(path)
                stats["archive_files"] += 1
            elif ext in {".tar",".tgz",".gz",".bz2",".xz"}:
                archive_names = tar_info(path)
                if archive_names:
                    stats["archive_files"] += 1

            combined = text + ("\n" + embedded if embedded else "")
            tags=urls=domains=packages=headings=[]
            title = ""
            if combined:
                tags,urls,domains,packages,title,headings = analyze_text(combined, ext)

            tables = []
            if kind == "SQLITE" or ext in {".db",".sqlite",".sqlite3"}:
                tables = sqlite_tables(path)
                if tables:
                    stats["sqlite"] += 1

            digest = sha256_file(path)
            excerpt = combined[:MAX_EXCERPT] if combined else ""

            cur = con.execute("""
            INSERT INTO files(
             path,parent,filename,extension,size_bytes,modified,sha256,
             detected_kind,path_class,generic_name,is_text,html_title,
             headings,known_tags,urls,domains,package_ids,sqlite_tables,excerpt
            ) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
            """,(
                str(rel),str(rel.parent),filename,ext,st.st_size,
                datetime.fromtimestamp(st.st_mtime).isoformat(),
                digest,kind,pclass,generic,int(bool(combined)),title,
                json.dumps(headings,ensure_ascii=False),
                json.dumps(tags),json.dumps(urls),json.dumps(domains),
                json.dumps(packages),json.dumps(tables),excerpt
            ))
            fid = cur.lastrowid

            if archive_names:
                con.executemany("INSERT INTO archive_entries VALUES(?,?)",
                                [(fid,n) for n in archive_names])

            if have_fts:
                con.execute("""
                INSERT INTO file_search(
                 rowid,path,html_title,headings,known_tags,urls,domains,package_ids,excerpt
                ) VALUES(?,?,?,?,?,?,?,?,?)
                """,(fid,str(rel),title," ".join(headings)," ".join(tags),
                     " ".join(urls)," ".join(domains)," ".join(packages),excerpt))

            stats["files"] += 1
            stats["bytes"] += st.st_size
            stats["generic"] += generic
            stats["text"] += int(bool(combined))
            stats["html"] += int(ext in {".html",".htm"})
            stats["tagged"] += int(bool(tags))
            stats["class:"+pclass] += 1

            if stats["files"] % 1000 == 0:
                con.commit()
                log(f"PROGRESS files={stats['files']} generic={stats['generic']} text={stats['text']}")

        except Exception as e:
            stats["errors"] += 1
            log(f"ERROR {path}: {e}")

con.commit()

duplicate_groups = con.execute("""
SELECT COUNT(*) FROM (
 SELECT sha256 FROM files
 WHERE sha256 NOT LIKE 'ERROR:%'
 GROUP BY sha256 HAVING COUNT(*)>1
)
""").fetchone()[0]

unique_hashes = con.execute("""
SELECT COUNT(DISTINCT sha256) FROM files WHERE sha256 NOT LIKE 'ERROR:%'
""").fetchone()[0]

generic_rows = con.execute("""
SELECT filename,COUNT(*) FROM files
WHERE generic_name=1 GROUP BY filename
ORDER BY COUNT(*) DESC,filename LIMIT 100
""").fetchall()

index_rows = con.execute("""
SELECT path,html_title,headings,known_tags,sha256 FROM files
WHERE lower(filename) IN ('index.html','index.htm')
ORDER BY path
""").fetchall()

tag_rows = con.execute("""
SELECT path,known_tags FROM files
WHERE known_tags!='[]'
ORDER BY path LIMIT 5000
""").fetchall()

archive_count = con.execute("SELECT COUNT(DISTINCT file_id) FROM archive_entries").fetchone()[0]
elapsed = time.time()-started

with REPORT.open("w",encoding="utf-8") as f:
    f.write("FORGEFRONT CONTENT-AWARE DELL FORENSIC SCAN\n")
    f.write("==========================================\n\n")
    f.write(f"Source: {SOURCE}\nDatabase: {DB}\n")
    f.write(f"Completed: {datetime.now().isoformat()}\nElapsed seconds: {elapsed:.1f}\n\n")
    f.write(f"Files cataloged: {stats['files']}\n")
    f.write(f"Bytes cataloged: {stats['bytes']}\n")
    f.write(f"Readable/text-bearing files: {stats['text']}\n")
    f.write(f"Generic-name files: {stats['generic']}\n")
    f.write(f"HTML files: {stats['html']}\n")
    f.write(f"Archives inspected: {archive_count}\n")
    f.write(f"SQLite databases inspected: {stats['sqlite']}\n")
    f.write(f"Known-project content matches: {stats['tagged']}\n")
    f.write(f"Unique hashes: {unique_hashes}\n")
    f.write(f"Duplicate-content groups: {duplicate_groups}\n")
    f.write(f"Errors: {stats['errors']}\n")
    f.write(f"FTS5 full-text search enabled: {have_fts}\n\n")

    f.write("PATH CLASSIFICATION\n-------------------\n")
    for k,v in sorted(stats.items()):
        if k.startswith("class:"):
            f.write(f"{k[6:]}: {v}\n")

    f.write("\nGENERIC FILENAMES\n-----------------\n")
    for name,count in generic_rows:
        f.write(f"{count:>6}  {name}\n")

    f.write("\nINDEX.HTML / INDEX.HTM DISCOVERY\n--------------------------------\n")
    for path,title,headings,tags,digest in index_rows:
        f.write(f"\nPATH: {path}\nSHA256: {digest}\n")
        f.write(f"TITLE: {title or '[none]'}\nHEADINGS: {headings}\nTAGS: {tags}\n")

    f.write("\nKNOWN PROJECT CONTENT MATCHES\n-----------------------------\n")
    for path,tags in tag_rows:
        f.write(f"{path} | {tags}\n")

con.close()
log(f"COMPLETE files={stats['files']} errors={stats['errors']} elapsed={elapsed:.1f}s")
log(f"REPORT={REPORT}")
log(f"DATABASE={DB}")
PY

rm -f "$LOG"

systemd-run \
  --unit="$UNIT" \
  --collect \
  --description="ForgeFront Dell content-aware forensic scan" \
  /usr/bin/python3 "$PYFILE" "$SOURCE" "$DB" "$REPORT" "$LOG"

echo
echo "=== FORENSIC SCAN LAUNCHED ==="
echo "UNIT=$UNIT"
echo "DATABASE=$DB"
echo "REPORT=$REPORT"
echo "LOG=$LOG"
systemctl status "$UNIT" --no-pager
