import {
  Callout,
  Card,
  CardBody,
  CardHeader,
  Divider,
  Grid,
  H1,
  H2,
  H3,
  Pill,
  Row,
  Spacer,
  Stack,
  Stat,
  Table,
  Text,
  useHostTheme,
} from "cursor/canvas";

export default function TheBrittReview() {
  const theme = useHostTheme();

  return (
    <Stack gap={24} style={{ padding: 24, maxWidth: 960 }}>
      <Stack gap={8}>
        <H1>THE BRITT v3.1.0 — Review</H1>
        <Text tone="secondary">
          Source: Desktop zip · ~39KB · 22/22 tests pass · reviewed Aug 12, 2026
        </Text>
        <Row gap={8} style={{ flexWrap: "wrap" }}>
          <Pill tone="warning">Not enterprise-grade</Pill>
          <Pill tone="neutral">Useful personal scaffold</Pill>
          <Pill tone="danger">Marketing &gt; substance</Pill>
        </Row>
      </Stack>

      <Callout tone="warning">
        Verdict: Solid local agent skeleton with real gateway + audit logging.
        The &quot;Enterprise / Production / zero-trust / hybrid vector&quot; packaging
        oversells what is actually here. Safe to experiment with; do not treat
        as a hardened enterprise agent.
      </Callout>

      <Grid columns={4} gap={12}>
        <Stat value="22/22" label="Unit + hostile tests" />
        <Stat value="~39KB" label="Package size" tone="info" />
        <Stat value="15" label="Native tools" />
        <Stat value="OWNER" label="Default auth = full access" tone="warning" />
      </Grid>

      <Divider />

      <H2>What it actually is</H2>
      <Text>
        A pure-Python CLI agent: Gemini or Ollama plans steps, then calls local
        tools (files, shell, Python subprocess, HTTP, scheduler) through an
        AuthorityGateway that logs HMAC-chained receipts. Optional 4-stage
        &quot;swarm&quot; runs four sequential BrittAgent passes. SQLite memory +
        TF-IDF RAG. Zero required pip deps.
      </Text>

      <Grid columns={2} gap={16}>
        <Card>
          <CardHeader>Real strengths</CardHeader>
          <CardBody>
            <Stack gap={8}>
              <Text>• Agent path really goes through AuthorityGateway</Text>
              <Text>• HMAC ledger detects rewrite tampering (verified in tests)</Text>
              <Text>• Process timeouts + taskkill tree cleanup on Windows</Text>
              <Text>• Capability packages are a sane RBAC sketch</Text>
              <Text>• Deep key-based secret redaction works</Text>
              <Text>• Crash recovery marks RUNNING → DEGRADED</Text>
              <Text>• Clean module layout for the size</Text>
            </Stack>
          </CardBody>
        </Card>
        <Card>
          <CardHeader>Claim vs reality</CardHeader>
          <CardBody>
            <Stack gap={8}>
              <Text>• &quot;Hybrid dense vector&quot; → TF-IDF only, no embeddings</Text>
              <Text>• &quot;ASK_FIRST interactive&quot; → hard deny, never prompts</Text>
              <Text>• &quot;Zero bypass&quot; → execute_tool() skips gateway</Text>
              <Text>• Swarm &quot;Security Auditor&quot; → ledger.verify_integrity()</Text>
              <Text>• States BLOCKED / CANCELLED never assigned</Text>
              <Text>• &quot;Sandbox&quot; Python = host subprocess, full privileges</Text>
              <Text>• Production/Stable classifier on a thin scaffold</Text>
            </Stack>
          </CardBody>
        </Card>
      </Grid>

      <Divider />

      <H2>Security posture</H2>
      <Table
        headers={["Issue", "Severity", "Why it matters"]}
        rows={[
          [
            "Default OWNER_FULL_ACCESS",
            "High",
            "Packages/modes exist but default turns them off",
          ],
          [
            "No workspace jail",
            "High",
            "Only denylists System32/etc — can write most of the disk",
          ],
          [
            "execute_tool() bypass",
            "High",
            "Public helper runs tools with zero gateway/ledger",
          ],
          [
            "Hardcoded HMAC default key",
            "High",
            "Anyone who knows the default can forge ledger entries",
          ],
          [
            "Dangerous-cmd substring list",
            "Med",
            "Easy evade: Remove-Item, encoded, alternate shells",
          ],
          [
            "Python/shell not sandboxed",
            "Med",
            "Timeouts ≠ isolation; agent can still own the machine",
          ],
          [
            "Hostile suite is friendly",
            "Med",
            "Does not attack bypass path, jail, or ASK_FIRST UX",
          ],
        ]}
        rowTone={[
          "danger",
          "danger",
          "danger",
          "danger",
          "warning",
          "warning",
          "warning",
        ]}
      />

      <Spacer size={8} />

      <H2>Architecture read</H2>
      <Grid columns={3} gap={12}>
        <Card>
          <CardHeader trailing={<Pill size="sm">OK</Pill>}>
            Agent loop
          </CardHeader>
          <CardBody>
            <Text tone="secondary">
              Standard tool-use loop, max iterations, DEGRADED/FAILED/TIMEOUT
              mapping is clearer than most hobby agents.
            </Text>
          </CardBody>
        </Card>
        <Card>
          <CardHeader trailing={<Pill size="sm" tone="warning">Thin</Pill>}>
            Swarm
          </CardHeader>
          <CardBody>
            <Text tone="secondary">
              Four sequential agents sharing memory. Not independent
              verification — Security stage does not inspect code.
            </Text>
          </CardBody>
        </Card>
        <Card>
          <CardHeader trailing={<Pill size="sm" tone="warning">Thin</Pill>}>
            RAG
          </CardHeader>
          <CardBody>
            <Text tone="secondary">
              Lexical TF-IDF over SQLite. Fine for tiny workspaces; not hybrid
              vector search as advertised.
            </Text>
          </CardBody>
        </Card>
      </Grid>

      <Divider />

      <H2>Opinion — should you use it?</H2>
      <Stack gap={12}>
        <H3>Yes, if…</H3>
        <Text>
          You want a small, inspectable Gemini/Ollama automation shell on your
          machine with audit receipts and capability knobs you can tighten.
          Good learning / fork base.
        </Text>
        <H3>No / not yet, if…</H3>
        <Text>
          You need something you can hand to other people, run unattended with
          real blast-radius controls, or call &quot;enterprise zero-trust.&quot;
          Cursor / Claude Code / OpenHands / similar already cover the same
          job with more depth.
        </Text>
        <Callout tone="info">
          If you keep it: flip default to RESTRICTED or ASK_FIRST that actually
          prompts; jail paths to WORKSPACE_DIR; delete or gateway-wrap
          execute_tool; rotate HMAC key from env only; rewrite hostile tests to
          attack those claims.
        </Callout>
      </Stack>

      <Text tone="tertiary" style={{ color: theme.textSecondary }}>
        Honesty note: README still says v3.0.0; pyproject says 3.1.0. Author
        email antigravity@google.com and Production/Stable classifier read as
        packaging theater, not product maturity.
      </Text>
    </Stack>
  );
}
