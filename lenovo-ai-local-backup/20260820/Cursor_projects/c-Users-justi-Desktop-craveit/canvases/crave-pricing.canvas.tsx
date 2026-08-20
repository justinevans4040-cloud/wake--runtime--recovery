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
  useHostTheme,
} from "cursor/canvas";

const done = [
  ["Customer PWA", "Map, trucks, live stock, menu, cart, checkout, track"],
  ["Concept Lab + story + catering", "Idea submit + brand story sections"],
  ["Driver board", "Staff gate, GPS ping, orders, stock"],
  ["Ops board", "Routes, assign stock, advance orders, inbox"],
  ["Fleet API", "Storefront, orders, inventory concurrency, concepts"],
  ["Phone install", "PWA — Add to Home Screen (iOS/Android)"],
  ["Live hosting", "https://crave-it-create-it.vercel.app"],
  ["Staff lock (shipped)", "Production OPS_TOKEN — not the Stripe paywall"],
];

const finish = [
  ["Stripe food paywall", "Checkout so orders actually charge", "High"],
  ["Owner photos / menu / email", "Replace SVG placeholders + real catering contact", "High"],
  ["Durable database", "JSON runtime resets on serverless cold paths", "High"],
  ["Owner content admin", "Change menu/prices/photos without code", "Med"],
  ["Native Expo app", "Scaffold only — web PWA covers phones for now", "Low"],
];

const priceRows = [
  ["Agency custom build (similar scope)", "$8,000–$18,000", "What shops charge from scratch"],
  ["What you have live today", "$4,000–$7,000", "Working fleet PWA + ops/driver + host"],
  ["Finish package (Stripe + DB + content)", "+$2,000–$4,000", "To call it production-paid"],
  ["Monthly (host + small updates)", "$75–$200 / mo", "You keep ownership; he pays retain"],
];

export default function CravePricingCanvas() {
  const theme = useHostTheme();

  return (
    <Stack gap={20} style={{ padding: 20, maxWidth: 920 }}>
      <Stack gap={6}>
        <H1>Crave It — build value & price</H1>
        <Text tone="secondary">
          Source: repo docs + live Vercel deploy · Jul 28, 2026 · You own the app; he licenses use
        </Text>
      </Stack>

      <Callout tone="warning">
        Stripe food paywall is still unfinished. Staff code ≠ paywall. Quote tonight on what’s
        live, plus a finish fee for payments + content.
      </Callout>

      <Grid columns={3} gap={12}>
        <Stat value="~70%" label="Customer fleet promise done" tone="success" />
        <Stat value="~40%" label="Production-paid complete" tone="warning" />
        <Stat value="$5–6k" label="Recommended ask tonight" />
      </Grid>

      <Card>
        <CardHeader>Done (ships / usable tonight)</CardHeader>
        <CardBody style={{ padding: 0 }}>
          <Table
            headers={["Area", "What he gets"]}
            rows={done.map(([a, b]) => [a, b])}
            rowTone={done.map(() => "success" as const)}
          />
        </CardBody>
      </Card>

      <Card>
        <CardHeader>Still to finish</CardHeader>
        <CardBody style={{ padding: 0 }}>
          <Table
            headers={["Item", "Why it matters", "Priority"]}
            rows={finish.map(([a, b, c]) => [
              a,
              b,
              <Pill key={c} tone={c === "High" ? "warning" : "neutral"}>
                {c}
              </Pill>,
            ])}
          />
        </CardBody>
      </Card>

      <Stack gap={8}>
        <H2>What to charge</H2>
        <Text tone="secondary">
          Small food business, custom fleet software you still own — not a $500 template site,
          not a $40k enterprise build.
        </Text>
        <Table
          headers={["Frame", "Range", "Notes"]}
          rows={priceRows.map((r) => [...r])}
        />
      </Stack>

      <Card variant="outlined">
        <CardHeader trailing={<Pill tone="info">Say this</Pill>}>
          Recommended deal
        </CardHeader>
        <CardBody>
          <Stack gap={10}>
            <Text weight="semibold" style={{ color: theme.tokens.text.primary }}>
              $5,500 for what’s live now (you keep ownership)
            </Text>
            <Text tone="secondary">
              + $2,500 when Stripe + real menu/photos + durable data are done
            </Text>
            <Text tone="secondary">
              + $100–$150/mo hosting & minor content updates
            </Text>
            <Divider />
            <Text>
              Floor if cash-tight: <Text weight="semibold">$3,500</Text> now +{" "}
              <Text weight="semibold">$150/mo</Text>. Don’t go under ~$3k for this scope —
              you’d be giving it away.
            </Text>
            <Row gap={8} wrap>
              <Pill tone="success">Live URL works</Pill>
              <Pill tone="warning">Paywall not live</Pill>
              <Pill tone="neutral">You own IP</Pill>
            </Row>
          </Stack>
        </CardBody>
      </Card>

      <Text tone="tertiary" style={{ fontSize: 12 }}>
        Live: https://crave-it-create-it.vercel.app
      </Text>
    </Stack>
  );
}
