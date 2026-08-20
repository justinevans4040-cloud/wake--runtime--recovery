import {
  BarChart,
  Callout,
  Card,
  CardBody,
  CardHeader,
  Divider,
  Grid,
  H1,
  H2,
  H3,
  Link,
  Pill,
  Row,
  Stack,
  Stat,
  Table,
  Text,
} from "cursor/canvas";

/**
 * Sourced Aug 2026 from BLS OOH / Emp tables, CompTIA State of the Tech
 * Workforce 2025, CyberSeek (NICE/Lightcast/CompTIA), WEF Future of Jobs 2025,
 * CNBC/Axios interviews, RFID Journal (Kevin Ashton).
 */
const OPENINGS = [
  { label: "Computer occupations (BLS)", value: 318 },
  { label: "Software developers (BLS)", value: 115 },
  { label: "Info security analysts (BLS)", value: 16 },
  { label: "Cyberseek listings (12 mo)", value: 514 },
];

export default function TechTalentDemand() {
  return (
    <Stack gap={24}>
      <Stack gap={8}>
        <H1>Why the world still needs tech people</H1>
        <Text tone="secondary">
          Real numbers for career changers and students — not vibes. Sourced
          Aug 2026 from BLS, CompTIA, CyberSeek, and WEF.
        </Text>
        <Row gap={8} wrap>
          <Pill tone="info">Workforce demand</Pill>
          <Pill>Industry quotes</Pill>
          <Pill tone="neutral">IoT history</Pill>
        </Row>
      </Stack>

      <Callout tone="info" title="Bottom line">
        Tech jobs are still growing faster than the overall U.S. workforce.
        Employers say skill gaps are the #1 barrier to transforming their
        businesses. Learning AI / ML literacy is not theater — it is the
        fastest-rising skill cluster on the planet.
      </Callout>

      <Grid columns={4} gap={12}>
        <Stat
          value="~318k"
          label="U.S. computer-occupation openings / year"
          tone="info"
        />
        <Stat
          value="2×"
          label="Tech workforce growth vs all U.S. jobs"
          tone="success"
        />
        <Stat value="59 / 100" label="Workers needing training by 2030" />
        <Stat
          value="514k"
          label="U.S. cyber-related job listings (12 mo)"
          tone="warning"
        />
      </Grid>

      <Card>
        <CardHeader
          title="Annual openings vs hiring pressure"
          subtitle="Thousands · BLS 2024–34 avg openings; CyberSeek 12-month listings"
        />
        <CardBody>
          <BarChart
            categories={OPENINGS.map((d) => d.label)}
            series={[
              {
                name: "Openings / listings (thousands)",
                data: OPENINGS.map((d) => d.value),
              },
            ]}
            height={220}
          />
          <Text tone="secondary" size="small">
            Source: BLS Occupational Outlook / Emp tables (2024–34); CyberSeek
            June 2025 release (NICE · Lightcast · CompTIA). CyberSeek is
            postings volume, not unique seats — still a demand signal.
          </Text>
        </CardBody>
      </Card>

      <H2>Hard numbers</H2>
      <Table
        headers={["Claim", "Figure", "Source"]}
        rows={[
          [
            "Computer & IT occupations — openings per year",
            "~317,700",
            "BLS OOH · computer & information technology",
          ],
          [
            "Software developers — openings per year",
            "~115,200",
            "BLS Emp table 1.10 · 2024–34",
          ],
          [
            "Info security analysts — employment growth",
            "+28.5% (2024–34)",
            "BLS Emp table 1.10",
          ],
          [
            "Tech workforce growth vs overall U.S. workforce",
            "~2× as fast (next 10 years)",
            "CompTIA State of the Tech Workforce 2025",
          ],
          [
            "Net tech employment (U.S.)",
            "~9.6 million",
            "CompTIA Cyberstates / State of Tech Workforce 2025",
          ],
          [
            "Active AI-skill job postings (May 2025 snapshot)",
            "~125,000",
            "CompTIA State of the Tech Workforce 2025",
          ],
          [
            "Cybersecurity-related U.S. job listings (12 mo)",
            "514,359 (+12% YoY)",
            "CyberSeek · June 2025",
          ],
          [
            "Cyber supply–demand ratio",
            "74% (gap remains)",
            "CyberSeek · Lightcast",
          ],
          [
            "Workers needing training by 2030 (global)",
            "59 of every 100",
            "WEF Future of Jobs Report 2025",
          ],
          [
            "Employers citing skill gaps as top barrier",
            "63%",
            "WEF Future of Jobs Report 2025",
          ],
          [
            "Core skills expected to change by 2030",
            "39%",
            "WEF Future of Jobs Report 2025",
          ],
          [
            "Fastest-rising skills",
            "AI & big data → cyber → tech literacy",
            "WEF Future of Jobs Report 2025",
          ],
        ]}
      />

      <H2>What industry bosses actually said</H2>
      <Grid columns={1} gap={12}>
        <Card>
          <CardHeader
            title="Satya Nadella · Microsoft CEO"
            trailing={<Pill tone="info">Talent</Pill>}
          />
          <CardBody>
            <Text weight="semibold">
              “There can be a billion developers. In fact, the world needs a
              billion developers.”
            </Text>
            <Text tone="secondary" size="small">
              CNBC interview with Andrew Ross Sorkin (May 2023) — on AI as a
              democratizing learning tool, not a reason to stop training
              people.
            </Text>
            <Divider />
            <Text>
              Later (2026): AI lowers the floor so “anyone can be a software
              developer,” but raises the ceiling — you still need skills so
              generated code isn’t a black box. Best protection against
              displacement: learn the new medium and transform in-job.
            </Text>
          </CardBody>
        </Card>

        <Card>
          <CardHeader
            title="Jensen Huang · NVIDIA CEO"
            trailing={<Pill>Upskill everyone</Pill>}
          />
          <CardBody>
            <Text weight="semibold">
              “It is vital that we upskill everyone… Everyone’s jobs will
              change… There will be more jobs. But every job will be augmented
              by AI.”
            </Text>
            <Text tone="secondary" size="small">
              World Governments Summit / Axios coverage (2024–2025). His pitch
              to students: learn to use AI as an assistant — in any field.
            </Text>
          </CardBody>
        </Card>

        <Card>
          <CardHeader
            title="Bill Gates"
            trailing={<Pill tone="neutral">Still learn the guts</Pill>}
          />
          <CardBody>
            <Text weight="semibold">
              “It’s kind of like saying, should you learn to multiply, just
              because computers are really good at it?”
            </Text>
            <Text tone="secondary" size="small">
              Axios (Feb 2025) — coding/math still matter so you understand why
              AI is “crazy smart sometimes and so crazy stupid other times.”
            </Text>
          </CardBody>
        </Card>

        <Card>
          <CardHeader
            title="250+ CEOs (incl. Nadella, Chesky, Khosrowshahi)"
            trailing={<Pill tone="warning">Policy letter</Pill>}
          />
          <CardBody>
            <Text weight="semibold">
              “In the age of AI, we must prepare our children… to be AI
              creators, not just consumers.”
            </Text>
            <Text tone="secondary" size="small">
              Fortune (May 2025) — Code.org-organized letter urging mandatory
              CS / AI education; claimed risk of a ~$660B competitiveness miss
              if the U.S. lags.
            </Text>
          </CardBody>
        </Card>
      </Grid>

      <H2>Internet of Things — short origin story</H2>
      <Card>
        <CardHeader title="From missing lipstick to a named industry" />
        <CardBody>
          <Stack gap={10}>
            <Text>
              Mid-1990s: Kevin Ashton, a brand manager at Procter & Gamble,
              couldn’t keep a hot shade of lipstick on shelves. Barcodes lied
              about where product actually was. He chased RFID — tiny radio
              chips that could answer “what am I / where am I?” without line of
              sight.
            </Text>
            <Text>
              <Text weight="semibold">1999:</Text> Ashton titles a P&G
              presentation “Internet of Things,” linking RFID to the then-hot
              Internet. Same year he helps launch MIT’s Auto-ID Center with
              Sanjay Sarma, David Brock, and others — funded by P&G, Gillette,
              and consumer brands — to build a global RFID / Electronic Product
              Code system.
            </Text>
            <Text>
              <Text weight="semibold">2003→:</Text> Auto-ID Center hands
              standards work toward EPC/GS1; Auto-ID Labs keep researching.
              Walmart and others push RFID on pallets/cases. Ashton later
              wrote: 20th-century computers were “brains without senses” — IoT
              is how machines sense the physical world themselves.
            </Text>
            <Text tone="secondary" size="small">
              Sources: RFID Journal (Ashton, 2009 reprint of the essay); MIT
              Auto-ID Lab; Smithsonian / Newsweek profiles of Ashton.
            </Text>
            <Row gap={12} wrap>
              <Link href="https://www.rfidjournal.com/expert-views/that-internet-of-things-thing/73881/">
                Ashton’s IoT essay
              </Link>
              <Link href="https://autoid.mit.edu/">MIT Auto-ID Lab</Link>
              <Link href="https://www.bls.gov/ooh/computer-and-information-technology/">
                BLS computer & IT outlook
              </Link>
              <Link href="https://www.weforum.org/publications/the-future-of-jobs-report-2025/">
                WEF Future of Jobs 2025
              </Link>
            </Row>
          </Stack>
        </CardBody>
      </Card>

      <H3>How this maps to ForgeBuilder students</H3>
      <Text>
        You don’t need to be a “genius.” Employers are starving for people who
        can learn AI literacy, check decisions honestly, and keep learning —
        exactly the muscle this course trains. The industry already named the
        demand. Your job is to show up with receipts.
      </Text>
    </Stack>
  );
}
