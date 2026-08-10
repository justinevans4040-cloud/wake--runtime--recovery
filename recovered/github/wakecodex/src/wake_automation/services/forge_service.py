from __future__ import annotations

from pathlib import Path

from wake_automation.core.config import AppConfig
from wake_automation.core.utils import read_json, slugify, write_json


def scaffold_agent_pack(
    config: AppConfig,
    pack_id: str,
    display_name: str | None = None,
    kind: str = "agent",
    category: str = "general",
    sellable: bool = False,
) -> Path:
    normalized_id = slugify(pack_id).replace("-", "_")
    pack_root = config.forge_root / normalized_id
    if pack_root.exists():
        raise FileExistsError(f"Agent pack already exists: {pack_root}")

    prompts_root = pack_root / "prompts"
    notes_root = pack_root / "notes"
    prompts_root.mkdir(parents=True, exist_ok=True)
    notes_root.mkdir(parents=True, exist_ok=True)

    manifest = {
        "schema_version": "wake-agent-pack/v1",
        "id": normalized_id,
        "display_name": display_name or normalized_id.replace("_", " ").title(),
        "kind": kind,
        "category": category,
        "brand": "WAKE",
        "summary": "Replace this summary with the job this pack solves.",
        "visibility": "sellable" if sellable else "internal",
        "status": "draft",
        "core": {
            "role": "Define the operating identity of this pack.",
            "objective": "Describe the exact job this pack must complete.",
            "context": "Describe where this pack fits into the WAKE platform.",
            "constraints": [
                "Do not perform destructive actions without explicit approval.",
                "Report decisions, outputs, and failure states clearly.",
            ],
            "output_contract": [
                "summary",
                "artifacts",
                "next_actions",
            ],
        },
        "runtime": {
            "mode": "REVIEW",
            "kill_switch": True,
            "human_approval_required": True,
            "enabled_tools": [],
            "permissions": ["read"],
            "max_jobs_per_run": 1,
        },
        "cluster": {
            "members": [],
            "handoffs": [],
        },
        "packaging": {
            "sellable": sellable,
            "target_customer": "",
            "deliverables": [],
            "price_model": "undecided",
        },
        "artifacts": {
            "system_prompt": "prompts/system.md",
            "task_prompt": "prompts/tasks.md",
            "operator_notes": "README.md",
            "market_notes": "notes/market.md",
        },
    }
    write_json(pack_root / "manifest.json", manifest)

    (pack_root / "README.md").write_text(
        "\n".join(
            [
                f"# {manifest['display_name']}",
                "",
                "## Purpose",
                "Replace this with the job the agent or cluster is meant to solve.",
                "",
                "## Inputs",
                "- Define the inputs this pack expects.",
                "",
                "## Outputs",
                "- Define the outputs this pack must return.",
                "",
                "## Runtime Rules",
                "- REVIEW by default.",
                "- Require explicit approval before AUTO mode.",
                "- Respect the kill switch.",
                "",
                "## Commercial Direction",
                "- Define whether this stays internal or becomes a sellable pack.",
            ]
        ),
        encoding="utf-8",
    )
    (prompts_root / "system.md").write_text(
        "\n".join(
            [
                "# System Prompt",
                "",
                "ROLE:",
                "Define the operating identity of this pack.",
                "",
                "OBJECTIVE:",
                "Describe the exact outcome required.",
                "",
                "CONTEXT:",
                "Describe where this pack lives in WAKE.",
                "",
                "CONSTRAINTS:",
                "- Define hard boundaries.",
                "- Keep outputs structured.",
                "",
                "OUTPUT FORMAT:",
                "- summary",
                "- artifacts",
                "- next_actions",
            ]
        ),
        encoding="utf-8",
    )
    (prompts_root / "tasks.md").write_text(
        "\n".join(
            [
                "# Task Prompt Variants",
                "",
                "## Task 01",
                "Define the first production task for this pack.",
                "",
                "## Task 02",
                "Define the second production task for this pack.",
            ]
        ),
        encoding="utf-8",
    )
    (notes_root / "market.md").write_text(
        "\n".join(
            [
                "# Market Notes",
                "",
                "- Target customer:",
                "- Problem solved:",
                "- What makes this pack different:",
                "- What must stay private to WAKE Core:",
            ]
        ),
        encoding="utf-8",
    )
    return pack_root


def validate_agent_pack_path(path: Path) -> list[str]:
    manifest_path = path / "manifest.json" if path.is_dir() else path
    if not manifest_path.exists():
        return [f"Missing manifest: {manifest_path}"]

    manifest = read_json(manifest_path)
    return validate_agent_pack_manifest(manifest, manifest_path.parent)


def validate_agent_pack_manifest(manifest: dict, pack_root: Path) -> list[str]:
    errors: list[str] = []
    required_top_level = [
        "schema_version",
        "id",
        "display_name",
        "kind",
        "category",
        "brand",
        "summary",
        "visibility",
        "status",
        "core",
        "runtime",
        "cluster",
        "packaging",
        "artifacts",
    ]
    for key in required_top_level:
        if key not in manifest:
            errors.append(f"Missing top-level field: {key}")

    if manifest.get("schema_version") != "wake-agent-pack/v1":
        errors.append("schema_version must be wake-agent-pack/v1")

    if manifest.get("kind") not in {"agent", "cluster"}:
        errors.append("kind must be agent or cluster")

    runtime = manifest.get("runtime", {})
    if runtime.get("mode") not in {"REVIEW", "AUTO", "OFF"}:
        errors.append("runtime.mode must be REVIEW, AUTO, or OFF")

    core = manifest.get("core", {})
    for key in ["role", "objective", "context", "constraints", "output_contract"]:
        if key not in core:
            errors.append(f"Missing core field: {key}")

    artifacts = manifest.get("artifacts", {})
    for key in ["system_prompt", "task_prompt", "operator_notes", "market_notes"]:
        value = artifacts.get(key)
        if not value:
            errors.append(f"Missing artifacts field: {key}")
            continue
        if not (pack_root / value).exists():
            errors.append(f"Missing artifact file: {pack_root / value}")

    return errors


def list_agent_packs(config: AppConfig) -> list[dict[str, str]]:
    packs: list[dict[str, str]] = []
    for pack_root in sorted(path for path in config.forge_root.iterdir() if path.is_dir()):
        manifest_path = pack_root / "manifest.json"
        if not manifest_path.exists():
            packs.append({"id": pack_root.name, "status": "missing_manifest", "kind": "unknown"})
            continue
        manifest = read_json(manifest_path)
        packs.append(
            {
                "id": manifest.get("id", pack_root.name),
                "display_name": manifest.get("display_name", pack_root.name),
                "kind": manifest.get("kind", "unknown"),
                "status": manifest.get("status", "unknown"),
                "visibility": manifest.get("visibility", "unknown"),
            }
        )
    return packs
