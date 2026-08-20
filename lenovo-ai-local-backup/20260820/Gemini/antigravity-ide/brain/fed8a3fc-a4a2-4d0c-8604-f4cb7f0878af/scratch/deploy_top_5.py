import sys
from pathlib import Path
from uuid import uuid4
from datetime import datetime, timezone
import random

from wake_automation.core.config import AppConfig
from wake_automation.core.utils import slugify
from wake_automation.services.design_service import render_queue_item_assets
from wake_automation.services.platform_profiles import bundle_summary, profile_for
from wake_automation.services.queue_service import append_content_queue_item

top_5 = [
    ("Work the road you're on.", "philosophy"),
    ("Mirror Me.", "foundation"),
    ("A thousand yeses, and they throw you away for one no.", "truth"),
    ("He never needed someone to push him — he just needed someone who wouldn't leave.", "truth"),
    ("Confidence built through competence.", "foundation"),
]

config = AppConfig.load(Path("config/settings.local.json"))
template = {
    "type": "quote",
    "platforms": ["instagram", "facebook"],
    "caption": "{phrase}\n\nBuilt in WAKE. Follow for direction."
}
prepared_platforms = ["instagram", "facebook"]

themes = ["WAKE", "WAKE_CRIMSON", "WAKE_STEALTH"]

for phrase, category in top_5:
    queue_id = f"{datetime.now().strftime('%Y%m%d-%H%M%S-%f')}-{slugify(phrase)[:32]}-{uuid4().hex[:6]}"
    platform_targets = ["instagram", "facebook"]
    created_at = datetime.now(timezone.utc).isoformat()
    
    brand = random.choice(themes)
    themes.remove(brand)
    if not themes:
        themes = ["WAKE", "WAKE_CRIMSON", "WAKE_STEALTH"]

    platform_payloads = {
        platform: {
            "title": phrase,
            "caption": template["caption"].replace("{phrase}", phrase),
            "hashtags": [f"#{config.default_brand}", f"#{category.title().replace(' ', '')}"],
            "creative_spec": profile_for(platform),
        }
        for platform in platform_targets
    }
    
    item = {
        "id": queue_id,
        "created_at": created_at,
        "status": "queued",
        "content_type": "quote",
        "content": phrase,
        "caption": template["caption"].replace("{phrase}", phrase),
        "platform_targets": platform_targets,
        "media_paths": [],
        "source_asset_id": None,
        "approval_state": "approved", # Pre-approved for immediate deployment
        "publish_after": None,
        "result": None,
        "error": None,
        "brand": brand, 
        "mode": config.publishing_mode,
        "priority": 50,
        "attempt_count": 0,
        "last_attempt_at": None,
        "posted_at": None,
        "category": category,
        "platform_payloads": platform_payloads,
        "delivery_bundle": bundle_summary(queue_id, platform_payloads, config.enabled_platforms),
    }
    
    rendered_item = render_queue_item_assets(config, item, force=True)
    append_content_queue_item(config, rendered_item)
    print(f"Queued and rendered: {phrase} (Theme: {brand})")
