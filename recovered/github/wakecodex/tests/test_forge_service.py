import json
from pathlib import Path

from wake_automation.core.config import AppConfig
from wake_automation.services.forge_service import (
    list_agent_packs,
    scaffold_agent_pack,
    validate_agent_pack_path,
)


def _build_config(tmp_path):
    storage_root = tmp_path / "storage"
    config_path = tmp_path / "settings.local.json"
    config_path.write_text(
        json.dumps(
            {
                "paths": {
                    "local_root": str(storage_root),
                    "incoming": str(storage_root / "incoming"),
                    "archive": str(storage_root / "archive"),
                    "working": str(storage_root / "working"),
                    "transcripts": str(storage_root / "transcripts"),
                    "analysis": str(storage_root / "analysis"),
                    "clips": str(storage_root / "clips"),
                    "exports": str(storage_root / "exports"),
                    "backups": str(storage_root / "backups"),
                },
                "forge": {"root": str(tmp_path / "agent_packs")},
                "remote": {"enabled": False, "remote_root": str(tmp_path / "remote")},
                "tooling": {
                    "ffmpeg_bin": "ffmpeg",
                    "ffprobe_bin": "ffprobe",
                    "transcription_engines": ["faster_whisper", "whisper"],
                },
                "ingest": {"allowed_extensions": [".mp3"]},
                "transcription": {"language": "en", "model": "small"},
                "clips": {"target_ranges_seconds": [{"min": 15, "max": 30}]},
                "state": {
                    "job_db": str(storage_root / "backups" / "jobs.sqlite3"),
                    "sync_queue": str(storage_root / "backups" / "sync_queue.json"),
                    "content_queue": str(storage_root / "backups" / "content_queue.json"),
                },
                "content": {
                    "phrase_bank": str(tmp_path / "phrase_bank.json"),
                    "quote_template": str(tmp_path / "quote_post.json"),
                    "default_brand": "WAKE",
                },
                "publishing": {
                    "mode": "REVIEW",
                    "kill_switch": False,
                    "enabled_platforms": ["instagram", "facebook"],
                },
                "meta": {"access_token": "PASTE_YOUR_LONG_LIVED_ACCESS_TOKEN_HERE"},
                "instagram": {"ig_user_id": "PASTE_YOUR_IG_BUSINESS_USER_ID_HERE"},
                "facebook": {"page_id": "PASTE_YOUR_FACEBOOK_PAGE_ID_HERE"},
                "logging": {"file": str(tmp_path / "logs" / "pipeline.log")},
            }
        ),
        encoding="utf-8",
    )
    (tmp_path / "phrase_bank.json").write_text(json.dumps({"identity": ["test"]}), encoding="utf-8")
    (tmp_path / "quote_post.json").write_text(
        json.dumps({"type": "quote", "caption": "{phrase}", "platforms": ["instagram", "facebook"]}),
        encoding="utf-8",
    )
    return AppConfig.load(Path(config_path))


def test_scaffold_agent_pack_creates_valid_pack(tmp_path):
    config = _build_config(tmp_path)

    pack_root = scaffold_agent_pack(
        config,
        pack_id="marketing cluster",
        display_name="Marketing Cluster",
        kind="cluster",
        category="marketing",
        sellable=True,
    )

    errors = validate_agent_pack_path(pack_root)
    packs = list_agent_packs(config)

    assert pack_root.exists()
    assert errors == []
    assert packs[0]["id"] == "marketing_cluster"
    assert packs[0]["kind"] == "cluster"
    assert packs[0]["visibility"] == "sellable"
