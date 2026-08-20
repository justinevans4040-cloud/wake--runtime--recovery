import {
  Callout,
  Card,
  CardBody,
  CardHeader,
  Code,
  Divider,
  Grid,
  H1,
  H2,
  H3,
  Pill,
  Row,
  Stack,
  Stat,
  Table,
  Text,
} from "cursor/canvas";

const STATUS = {
  live_or_near: "Near cash",
  build_done: "Built, not sold",
  in_progress: "In progress",
  park: "Park",
  delete: "Delete / archive",
} as const;

export default function GitHubRevenueIpMap() {
  return (
    <Stack gap={24} style={{ padding: 24, maxWidth: 1100 }}>
      <Stack gap={8}>
        <H1>GitHub → revenue focus</H1>
        <Text tone="secondary">
          justinevans4040-cloud · Aug 6, 2026 · Store pipeline + agent IP map
        </Text>
      </Stack>

      <Callout tone="success">
        Partner Center: Python Pal, SpeakEasy, Tom&apos;s are Waiting to be
        released (not approved yet — Microsoft&apos;s clock). Terminal Forge is
        on hold (scope drift). Next build focus: Green Rack Runner → ForgeFront
        Store pack (Electron already exists; needs APPX identity +
        store-submission like Python Pal).
      </Callout>

      <Grid columns={4} gap={12}>
        <Stat label="Repos on GitHub" value="17" />
        <Stat label="Store-ready products" value="3" tone="success" />
        <Stat label="Agent packs (WAKE)" value="18+" tone="info" />
        <Stat label="Delete / archive" value="3" tone="warning" />
      </Grid>

      <Divider />

      <H2>Focus order (opinion)</H2>
      <Grid columns={3} gap={12}>
        <Card>
          <CardHeader
            trailing={<Pill tone="success" size="sm">1 · Cash</Pill>}
          >
            ForgeFront Store apps
          </CardHeader>
          <CardBody>
            <Stack gap={8}>
              <Text>
                Finish certification and go live. Same publisher CN, same
                packaging muscle, bilingual education brand.
              </Text>
              <Text weight="semibold">
                Hold: Terminal Forge. Next build: Green Rack Runner Store pack
                while the three wait on Microsoft.
              </Text>
            </Stack>
          </CardBody>
        </Card>
        <Card>
          <CardHeader
            trailing={<Pill tone="info" size="sm">2 · Platform</Pill>}
          >
            WakeForged + agent packs
          </CardHeader>
          <CardBody>
            <Stack gap={8}>
              <Text>
                After Store cash is moving: sell packs / Elite through
                wakeforged.com + WAKECodex forge (--sellable clusters).
              </Text>
              <Text tone="secondary">
                Do not expand Athere/Mesh/Engine until Store listings are live.
              </Text>
            </Stack>
          </CardBody>
        </Card>
        <Card>
          <CardHeader
            trailing={<Pill tone="neutral" size="sm">3 · Long IP</Pill>}
          >
            Books + lore vault
          </CardHeader>
          <CardBody>
            <Stack gap={8}>
              <Text>
                Architect&apos;s Renaissance + Sixth Gate stay copyright-held
                vaults. Blog/cover cadence only — not the rent path.
              </Text>
            </Stack>
          </CardBody>
        </Card>
      </Grid>

      <Divider />

      <H2>All GitHub projects</H2>
      <Text tone="secondary" size="small">
        Status is product readiness for revenue, not code quality.
      </Text>
      <Table
        headers={[
          "Repo",
          "What it is",
          "Done?",
          "Revenue fit",
          "Status",
        ]}
        rows={[
          [
            "toms-internet-guide",
            "Paid internet literacy · Partner Center product live",
            "Waiting to be released · 240 markets · 1 add-on",
            "One-time Store sale — publish now",
            STATUS.live_or_near,
          ],
          [
            "speakeasy",
            "On-device dictation · Store ID 9NN1J22323MG",
            "Waiting to be released · 240 markets · 2 add-ons",
            "Best recurring Store SKU — publish now",
            STATUS.live_or_near,
          ],
          [
            "terminal-forge",
            "Bilingual CLI learning — ON HOLD (scope drift)",
            "Not the intended product; do not expand",
            "Park — revisit only with a narrower brief",
            STATUS.park,
          ],
          [
            "python-pal",
            "Bilingual Python · ForgeFrontSystems.PythonPal",
            "Waiting to be released · 240 markets · 0 add-ons",
            "Paid education SKU — publish now",
            STATUS.live_or_near,
          ],
          [
            "wakeforged",
            "Agent command deck · Stripe Elite · Netlify deploy",
            "Site + checkout wiring; not a finished product business",
            "Agent shop front door",
            STATUS.build_done,
          ],
          [
            "wakecodex",
            "Local content pipeline + forge + 18 agent packs",
            "Operator system works; sellable packaging incomplete",
            "Agent IP factory",
            STATUS.in_progress,
          ],
          [
            "wakecodex-agent",
            "Sanitized public mirror of WAKE automation",
            "Mirror only",
            "Dev collaboration, not a SKU",
            STATUS.park,
          ],
          [
            "wake-engine-v6",
            "Evidence-linked local content workbench · installer CI",
            "Hackathon-grade product; not Store-sold",
            "Later platform SKU / demo",
            STATUS.park,
          ],
          [
            "wake-engine",
            "Older engine line",
            "Superseded by v6",
            "Archive",
            STATUS.park,
          ],
          [
            "athere-mesh",
            "Mesh / Titan / Resonance Bus docs + evidence",
            "Architecture + contest pack; not sellable",
            "R&D / provenance vault",
            STATUS.park,
          ],
          [
            "crave-it-create-it",
            "LV kitchen fleet PWA + driver POS · Vercel live",
            "Working ops product",
            "Client/ops revenue, not ForgeFront IP line",
            STATUS.build_done,
          ],
          [
            "green-rack-runner",
            "Pool tournament command center · dedicated repo · Electron bootstrap exists",
            "Next Store candidate — needs APPX + Partner Center pack",
            "Primary build focus now",
            STATUS.live_or_near,
          ],
          [
            "architects-renaissance",
            "Four-book series vault (Marcus Cross)",
            "Book I in progress; vault structure done",
            "Creative IP long-tail",
            STATUS.in_progress,
          ],
          [
            "the-sixth-gate",
            "Fiction manuscript project",
            "Scaffold + copyright notice",
            "Creative IP",
            STATUS.in_progress,
          ],
          [
            "clerk-netlify-template",
            "Template starter",
            "Boilerplate",
            "None",
            STATUS.delete,
          ],
          [
            "cursor-github-smoke-20260728",
            "Smoke test repo",
            "Disposable",
            "None — delete",
            STATUS.delete,
          ],
          [
            "wake-engine.github.8.1.2026",
            "Auto-generated monorepo stub",
            "Empty shell",
            "None — archive",
            STATUS.delete,
          ],
        ]}
        rowTone={[
          "success",
          "success",
          undefined,
          "success",
          "warning",
          "info",
          undefined,
          undefined,
          undefined,
          undefined,
          "warning",
          "success",
          "info",
          "info",
          "danger",
          "danger",
          "danger",
        ]}
      />

      <Divider />

      <H2>Microsoft Store lane (where cash is)</H2>
      <Table
        headers={["Product", "Partner Center status", "Package / identity", "Gate left"]}
        rows={[
          [
            "Tom's Internet Guide",
            "Waiting to be released · not approved yet",
            "ForgeFrontSystems.Tomsinternetguide",
            "Microsoft clock — fix only if cert fails",
          ],
          [
            "SpeakEasy",
            "Waiting to be released · not approved yet · 2 add-ons",
            "SpeakEasy by ForgeFront",
            "Microsoft clock — fix only if cert fails",
          ],
          [
            "Python Pal",
            "Waiting to be released · not approved yet",
            "ForgeFrontSystems.PythonPal",
            "Microsoft clock — fix only if cert fails",
          ],
          [
            "Terminal Forge",
            "ON HOLD — scope drift",
            "Do not expand",
            "Park",
          ],
          [
            "Green Rack Runner",
            "Next build focus",
            "Dedicated repo · Electron bootstrap exists",
            "APPX + store-submission + Partner Center reserve",
          ],
        ]}
      />

      <Divider />

      <H2>Agent opportunities (WAKE / WakeForged)</H2>
      <Text>
        These live under wakecodex/agent_packs. They are the sellable agent IP
        surface — not Microsoft Store apps. Monetize after Store cashflow, via
        WakeForged shop / Elite and forge packs marked --sellable.
      </Text>
      <Grid columns={2} gap={12}>
        <Card>
          <CardHeader>Operator / persona agents</CardHeader>
          <CardBody>
            <Stack gap={4}>
              <Code>miss_vale_command_layer</Code>
              <Code>agent_vale_vanguard_operator</Code>
              <Code>nyx_coding_operator</Code>
              <Code>echo_resonance_operator</Code>
              <Code>loom_resource_commander</Code>
              <Code>rune_validation_officer</Code>
              <Code>wake_operator_runtime</Code>
            </Stack>
          </CardBody>
        </Card>
        <Card>
          <CardHeader>Sellable clusters / desks</CardHeader>
          <CardBody>
            <Stack gap={4}>
              <Code>marketing_cluster (+ placeholder)</Code>
              <Code>content_creator_cluster</Code>
              <Code>forge_vanguard_cluster</Code>
              <Code>lead_pickup_followup_cluster</Code>
              <Code>operations_support_cluster</Code>
              <Code>qra_incident_response_cluster</Code>
              <Code>security_deployment_team</Code>
              <Code>service_business_dispatch_cluster</Code>
              <Code>deployment_relay · sop_runner · visual_ops_desk</Code>
            </Stack>
          </CardBody>
        </Card>
      </Grid>
      <Callout tone="info">
        Strongest first agent SKU later: marketing_cluster + content_creator_cluster
        (pairs with WAKECodex publish queue) or service_business_dispatch_cluster
        (pairs with Crave It ops patterns). Do not launch packs before Store apps
        prove publisher trust and payment rails.
      </Callout>

      <Divider />

      <H2>Organize the IP (path)</H2>
      <Stack gap={12}>
        <H3>Three buckets — one publisher story</H3>
        <Table
          headers={["Bucket", "Owns", "Repos", "Rule"]}
          rows={[
            [
              "ForgeFront Systems",
              "Microsoft Store consumer apps",
              "toms · speakeasy · python-pal · green-rack-runner (terminal-forge held)",
              "Only this bucket ships paid Store packages; leave Terminal Forge alone",
            ],
            [
              "Wake Industries / WakeForged",
              "Agents, automation, command deck",
              "wakecodex · wakeforged · wake-engine-v6 · athere-mesh",
              "Park Mesh/Engine; productize packs after Store live",
            ],
            [
              "Justin Evans creative",
              "Books, lore, covers",
              "architects-renaissance · the-sixth-gate",
              "Copyright vault; weekly publish optional, not cash gate",
            ],
          ]}
        />
        <H3>Hygiene this week</H3>
        <Stack gap={6}>
          <Text>
            1. Delete or archive smoke + empty stub repos so the org looks like a
            product company.
          </Text>
          <Text>
            2. Mark wake-engine (non-v6) archived; point README to wake-engine-v6.
          </Text>
          <Text>
            3. Keep Crave It as ops/client. Green Rack Runner is now a ForgeFront
            Store candidate — treat it like Python Pal, not a side HTML toy.
          </Text>
          <Text>
            4. One Partner Center queue: finish current cert → next APPX → next
            listing. No parallel new platforms until three Store SKUs are live.
          </Text>
        </Stack>
      </Stack>

      <Divider />

      <Card>
        <CardHeader trailing={<Pill tone="success" size="sm">Next 24–72h</Pill>}>
          One move
        </CardHeader>
        <CardBody>
          <Stack gap={8}>
            <Text weight="semibold">
              Next focus: Green Rack Runner Store packaging in its dedicated
              repo — ForgeFront APPX identity, store-submission pack, Partner
              Center product reserve. Same pattern as Python Pal. Leave Terminal
              Forge alone.
            </Text>
            <Text tone="secondary">
              The three Waiting-to-be-released apps stay on Microsoft&apos;s
              clock. Only touch them if Partner Center sends a cert failure to
              fix.
            </Text>
          </Stack>
        </CardBody>
      </Card>

      <Row gap={8} style={{ flexWrap: "wrap" }}>
        <Pill tone="success" size="sm">Near cash</Pill>
        <Pill tone="warning" size="sm">Built, not sold</Pill>
        <Pill tone="info" size="sm">In progress</Pill>
        <Pill tone="neutral" size="sm">Park</Pill>
        <Pill tone="deleted" size="sm">Delete / archive</Pill>
      </Row>
    </Stack>
  );
}
