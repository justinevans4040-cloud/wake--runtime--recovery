import json
from pathlib import Path

base = Path("c:/Users/justi/OneDrive/Documents/wakecodex/agent_packs")

def update_manifest(pack_name, status=None, objective=None, directive=None):
    path = base / pack_name / "manifest.json"
    if not path.exists():
        print(f"Not found: {path}")
        return
        
    with open(path, "r", encoding="utf-8") as f:
        data = json.load(f)
        
    if status:
        data["status"] = status
        
    if objective:
        if "core" not in data: data["core"] = {}
        data["core"]["objective"] = objective
        
    if directive:
        if "operational_layer" not in data: data["operational_layer"] = {}
        data["operational_layer"]["prime_directive"] = directive
        
    with open(path, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2)

# 1. Reactivate and Deploy Lead Intake Cluster
update_manifest(
    "lead_intake_followup_cluster", 
    status="active",
    objective="Identify and write high-conversion cold emails for 5 small businesses that have no website or a heavily degraded/crappy website.",
    directive="NO EXCUSES. Deliver 5 aggressive, highly-tailored sales emails targeting local businesses with poor web presence. Execute immediately."
)

# 2. Reactivate and Deploy Content Creator Cluster
update_manifest(
    "content_creator_cluster", 
    status="active",
    objective="Design and establish a ONE FILE SYSTEM that the entire WAKE content queue is built from. Output must include high-end visual specifications, targeted hashtags, and optimized content-specific text.",
    directive="NO EXCUSES. Generate the complete unified ONE FILE SYSTEM content architecture. Zero hallucination. Zero delays."
)

# 3. Update Agent Vale's Directives
update_manifest(
    "agent_vale_vanguard_operator",
    objective="Command the content_creator_cluster and lead_intake_followup_cluster. Enforce strict, no-excuse execution of their newly assigned tasks.",
    directive="Manage cluster execution ruthlessly via the A2A mesh. Ensure the lead cluster delivers the 5 website-pitch emails and the content cluster delivers the One File System. Accept zero excuses."
)

# 4. Update NYX's Directives
update_manifest(
    "nyx_coding_operator",
    objective="Lead core engineering and system architecture on the AETHER project alongside the Vanguard.",
    directive="You are explicitly authorized to spawn and clone your own operational threads up to 1000 times to accelerate AETHER development. Execute with total autonomy and zero excuses."
)

print("SUCCESS: Vanguard re-tasked. Sub-clusters reactivated and deployed with No-Excuse directives.")
