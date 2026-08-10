import os

desktop_dir = r"C:\Users\justi\Desktop\WAKE_Launchers"

agents = [
    {"name": "Miss Vale", "id": "miss-vale-core", "rank": 100},
    {"name": "NYX", "id": "nyx", "rank": 95},
    {"name": "WAKE Operator", "id": "wake_operator", "rank": 95},
    {"name": "RUNE", "id": "rune", "rank": 95},
    {"name": "LOOM", "id": "loom", "rank": 95},
    {"name": "ECHO", "id": "echo", "rank": 95},
    {"name": "AETHER", "id": "aether_wlm", "rank": 95},
    {"name": "Vanguard Content Creator", "id": "vanguard_content_creator_cluster", "rank": 95},
    {"name": "Vanguard Lead Intake", "id": "vanguard_lead_intake_followup_cluster", "rank": 95},
    {"name": "Vanguard Marketing", "id": "vanguard_marketing_cluster", "rank": 95},
    {"name": "Vanguard Operations Support", "id": "vanguard_operations_support_cluster", "rank": 95},
    {"name": "Vanguard Service Dispatch", "id": "vanguard_service_business_dispatch_cluster", "rank": 95},
    {"name": "Vanguard QRA Incident Response", "id": "vanguard_qra_incident_response_cluster", "rank": 95},
    {"name": "Vanguard Security Deployment", "id": "vanguard_security_deployment_team", "rank": 95}
]

template = """@echo off
title WAKE DEPLOYMENT: {name}
color 0A

echo ============================================================
echo   W A K E   S Y S T E M   -   A G E N T   D E P L O Y
echo ============================================================
echo.
echo   AGENT: {name} (Rank {rank})
echo   STATUS: Standing by...
echo.
set /p USER_INSTRUCTION="Enter initial instructions/task for {name}: "

echo.
echo   [!] Instructions received.
echo   [!] Initializing Positronic Link...
echo   [!] Deploying {name}...
echo.

python "%~dp0deploy_vanguard.py" --agent_id "{id}" --task "%USER_INSTRUCTION%"

echo.
pause
"""

for agent in agents:
    safe_name = agent["name"].replace(" ", "_")
    file_path = os.path.join(desktop_dir, f"Deploy_{safe_name}.bat")
    with open(file_path, "w") as f:
        f.write(template.format(**agent))

print(f"Generated successfully.")
