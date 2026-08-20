import {
  Callout,
  Card,
  CardBody,
  CardHeader,
  Divider,
  Grid,
  H1,
  H2,
  Pill,
  Row,
  Stack,
  Stat,
  Table,
  Text,
} from "cursor/canvas";

const PHASES = [
  {
    phase: "1",
    name: "Research gate",
    status: "Done",
    tone: "success" as const,
    detail: "Forge blocked until Research clears",
  },
  {
    phase: "2",
    name: "Free board fuel",
    status: "Done",
    tone: "success" as const,
    detail: "Free ML / spread / total prices",
  },
  {
    phase: "3",
    name: "Spread / total math",
    status: "Done + hardened",
    tone: "success" as const,
    detail: "Real engines; ML-adapt off; Forge mix",
  },
  {
    phase: "4",
    name: "Desk polish",
    status: "Done",
    tone: "success" as const,
    detail: "Slip stack flash; Forge blocked≠empty; Eye/Raven",
  },
  {
    phase: "5",
    name: "Local voice",
    status: "Next",
    tone: "info" as const,
    detail: "Ollama only; honest offline",
  },
];

export default function OdinFixRoadmapCanvas() {
  return (
    <Stack gap={20} style={{ padding: 20 }}>
      <Stack gap={6}>
        <H1>ODIN Fix Roadmap</H1>
        <Text tone="secondary" size="small">
          Free fuel only · ODIN = edge · one phase at a time · as of 2026-07-20
        </Text>
      </Stack>

      <Grid columns={3} gap={12}>
        <Stat value="4 / 5" label="Phases complete" tone="success" />
        <Stat value="Phase 5" label="Next up" tone="info" />
        <Stat value="MLB" label="Active sport lane" />
      </Grid>

      <Callout tone="success" title="Phase 4 shipped">
        Desk polish live (`?v=20260720desk4`): confirm Add stacks slip + Live
        dock; Forge bank blocked vs empty vs ready; Eye scarce / Raven quiet.
        Price-tap confirm bar stays locked.
      </Callout>

      <Card>
        <CardHeader trailing={<Pill tone="info" size="sm">Next</Pill>}>
          Phase 5 — Local voice
        </CardHeader>
        <CardBody>
          <Stack gap={8}>
            <Text>
              Chat uses installed local Ollama only — honest offline fallback,
              no paid cloud LLM.
            </Text>
            <Text tone="secondary" size="small">
              Out of scope until ordered: Dell install work, paid odds, NFL expand.
            </Text>
          </Stack>
        </CardBody>
      </Card>

      <Divider />

      <Stack gap={10}>
        <H2>Full roadmap</H2>
        <Table
          headers={["Phase", "Name", "Status", "One-line"]}
          columnAlign={["center", "left", "left", "left"]}
          rowTone={PHASES.map((p) => p.tone)}
          rows={PHASES.map((p) => [
            p.phase,
            p.name,
            <Pill tone={p.tone} size="sm">
              {p.status}
            </Pill>,
            p.detail,
          ])}
        />
        <Text tone="tertiary" size="small">
          Source: hub ACTIVE-WORK + ODIN Fix Roadmap · Phase 4 desk polish
          2026-07-20
        </Text>
      </Stack>

      <Card variant="borderless">
        <CardHeader>Doctrine</CardHeader>
        <CardBody>
          <Stack gap={6}>
            <Row gap={8} wrap>
              <Pill size="sm">Free market fuel</Pill>
              <Pill size="sm">ODIN = edge</Pill>
              <Pill size="sm">No paid odds</Pill>
            </Row>
            <Text tone="secondary" size="small">
              Market prices are fuel. ODIN’s job is research, math, and risk —
              not buying someone else’s numbers.
            </Text>
          </Stack>
        </CardBody>
      </Card>

      <Text tone="tertiary" size="small">
        Phase 5 (local Ollama voice) waits until Phase 4 is done.
      </Text>
    </Stack>
  );
}
