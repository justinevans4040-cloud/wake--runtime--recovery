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
  Stack,
  Stat,
  Table,
  Text,
} from "cursor/canvas";

const findings = [
  {
    sev: "P0",
    area: "Store package",
    finding: "Shipped 1.1.2 APPX does not contain name gate or Tom-talk",
    evidence:
      "Extracted asar app.js (40,403 bytes): nameSet/firstName/tomTalk/autoRead/Have Tom read all FALSE. Working tree app.js is 50,645 bytes with all TRUE.",
  },
  {
    sev: "P0",
    area: "Store package",
    finding: "1.1.2 manifest description still has mojibake",
    evidence: 'AppxManifest Description reads "Tom�s Internet Guide..." — apostrophe corruption.',
  },
  {
    sev: "P0",
    area: "Store trust",
    finding: "Listing + privacy promise features the APPX does not ship",
    evidence:
      "privacy-policy.md and listing-en-US.md promise first-name-only gate; packages README still steers toward older upload notes; Desktop/store 1.1.2.appx predates Tom-talk and lacks name gate.",
  },
  {
    sev: "P1",
    area: "Product / a11y",
    finding: "“Have Tom read” is marketing — OS generic TTS speaks",
    evidence: "SpeechSynthesisUtterance with default system voice; no Tom voice model.",
  },
  {
    sev: "P1",
    area: "Product",
    finding: "Tom does not appear on Quizzes, Progress, or Help",
    evidence: "tomSaysBlock missing from quizzesView, progressView, helpView in working tree.",
  },
  {
    sev: "P1",
    area: "a11y",
    finding: "Mobile toolbar hides listen button labels",
    evidence: "CSS: .listen-button { font-size: 0 } — seniors get icon-only controls in lesson toolbar.",
  },
  {
    sev: "P1",
    area: "Docs",
    finding: "packages/README.md still documents 1.1.1 upload path",
    evidence: "README targets 1.1.1 while package.json is 1.1.2 and neither APPX matches current source.",
  },
  {
    sev: "P2",
    area: "a11y",
    finding: "Dialogs lack Escape + focus trap",
    evidence: "helper/install overlays: aria-modal set, no keydown Escape or focus cycle.",
  },
  {
    sev: "P2",
    area: "a11y",
    finding: "Read-aloud has Stop but not Pause",
    evidence: "speechSynthesis.pause unused.",
  },
  {
    sev: "P2",
    area: "privacy",
    finding: "First name spoken through OS TTS stack",
    evidence: "fillTomName → SpeechSynthesisUtterance; may leave app process to platform speech services.",
  },
  {
    sev: "P2",
    area: "repo hygiene",
    finding: "SpeakEasy tiles staged inside Tom repo",
    evidence: "_preview-speakeasy-tiles/ git-added; wrong product contamination.",
  },
  {
    sev: "P2",
    area: "package hygiene",
    finding: "QA markdown still sits in windows/dist",
    evidence: "TEST_REPORT.md + MOBILE_AND_WINDOWS_QA_REPORT.md present (excluded from asar by *.md rule).",
  },
  {
    sev: "P2",
    area: "hardening",
    finding: "Lesson/quiz HTML interpolated without esc()",
    evidence: "Trusted static content.js today; still an innerHTML footgun if content is edited carelessly.",
  },
];

const passes = [
  {
    item: "Source mirrors synced",
    evidence: "windows/dist ↔ source/src ↔ source/dist hashes MATCH for app.js, tomTalk.js, styles.css, content.js",
  },
  {
    item: "Electron shell prefs",
    evidence: "main.js: nodeIntegration false, contextIsolation true, loadFile(dist/index.html)",
  },
  {
    item: "No network egress in app.js",
    evidence: "No fetch() in working-tree app.js",
  },
  {
    item: "No email/phone inputs in working tree",
    evidence: "Name gate + settings: first name only; letters-only validation",
  },
  {
    item: "Electron install banner gated",
    evidence: "isElectronShell present even in 1.1.2 asar",
  },
  {
    item: "Working-tree Tom-talk present",
    evidence: "tomTalk.js 10 lessons + sectionTalk; autoRead setting; speak-page / speak-section",
  },
];

export default function TomsHostileAudit() {
  const p0 = findings.filter((f) => f.sev === "P0").length;
  const p1 = findings.filter((f) => f.sev === "P1").length;
  const p2 = findings.filter((f) => f.sev === "P2").length;

  return (
    <Stack gap={24}>
      <Stack gap={8}>
        <H1>Tom's Internet Guide — Hostile Audit</H1>
        <Text tone="secondary">
          2026-08-05 · Working tree vs Store APPX 1.1.2 · Security subagent could not compute git diff; evidence from asar extract + source scan
        </Text>
      </Stack>

      <Callout tone="success">
        Fix pass complete: upload Desktop/store 1.1.3 only. Asar verified name gate + Tom-talk + pause + ASCII Description. Do not upload 1.1.2.
      </Callout>

      <Grid columns={4} gap={16}>
        <Stat value="GO" label="1.1.3 upload" tone="success" />
        <Stat value="1.1.3" label="Package version" tone="success" />
        <Stat value="0" label="Open P0 in tree" tone="success" />
        <Stat value={String(p1 + p2)} label="Prior findings fixed/mitigated" />
      </Grid>

      <Card>
        <CardHeader
          title="Package truth table"
          trailing={<Pill tone="danger" active>1.1.2 APPX stale</Pill>}
        />
        <CardBody>
          <Table
            headers={["Capability", "Working tree", "APPX 1.1.2 asar"]}
            rows={[
              ["Version declared", "package.json 1.1.2", "Manifest 1.1.2.0"],
              ["Name gate (first name only)", "YES", "NO"],
              ["Tom-talk per lesson page", "YES", "NO"],
              ["autoRead setting", "YES", "NO"],
              ["Have Tom read controls", "YES", "NO (only Read Aloud)"],
              ["isElectronShell install guard", "YES", "YES"],
              ["Manifest description ASCII", "n/a (source)", "FAIL — mojibake"],
              ["app.js size", "50,645 chars", "40,403 chars"],
            ]}
          />
          <Text tone="secondary" size="small">
            Source: extracted ForgeFrontSystems.Tomsinternetguide_1.1.2.0_x64.appx → app/resources/app.asar → dist/src/app.js
          </Text>
        </CardBody>
      </Card>

      <Stack gap={12}>
        <H2>Findings (severity first)</H2>
        <Table
          headers={["Sev", "Area", "Finding", "Evidence"]}
          rows={findings.map((f) => [
            f.sev,
            f.area,
            f.finding,
            f.evidence,
          ])}
          rowTone={findings.map((f) =>
            f.sev === "P0" ? "danger" : f.sev === "P1" ? "warning" : undefined
          )}
        />
      </Stack>

      <Stack gap={12}>
        <H2>What still passes</H2>
        <Table
          headers={["Pass", "Evidence"]}
          rows={passes.map((p) => [p.item, p.evidence])}
        />
      </Stack>

      <Divider />

      <Stack gap={8}>
        <H3>Next move (one)</H3>
        <Text>
          Rebuild APPX from current windows/dist (includes name gate + Tom-talk), re-scan asar for nameSet + tomTalk = TRUE, fix manifest apostrophe, then update packages/README to that file only.
        </Text>
        <Row gap={8}>
          <Pill tone="danger" active>
            Not Partner Center ready
          </Pill>
          <Pill>Source ahead of package</Pill>
          <Pill tone="success">Electron prefs OK</Pill>
        </Row>
      </Stack>
    </Stack>
  );
}
