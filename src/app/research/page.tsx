import Link from "next/link";
import type { Metadata } from "next";
import { ArrowDownToLine, ArrowLeft, ArrowUpRight, FlaskConical } from "lucide-react";
import dataset from "../../../research/ray-pilot.json";
import results from "../../../research/rules-result.json";

export const metadata: Metadata = { title: "Ray diagnosis study" };

const metrics = [
  { label: "Ray captures evaluated", value: results.unique_captures, detail: "3 per scheduling condition" },
  { label: "Full telemetry", value: `${results.views.full.correct_labels}/${results.views.full.observations}`, detail: "Correct rules diagnoses" },
  { label: "Partial telemetry", value: `${results.views.partial.correct_abstentions}/${results.views.partial.insufficient_evidence_cases}`, detail: "Correct rules abstentions" },
];

const example = dataset.cases.find((item) => item.partition === "evaluation" && item.label === "nested_reservation");

export default function ResearchPage() {
  return (
    <>
      <a className="lab-skip" href="#research-main">Skip to content</a>
      <header className="lab-header">
        <div className="lab-width lab-nav">
          <Link href="/" className="lab-brand"><ArrowLeft aria-hidden="true" size={18} /> NestedTune Guard</Link>
          <a className="lab-source" href="/research/data" download="nestedtune-ray-pilot.json" aria-label="Download pilot data and rules results">
            <ArrowDownToLine aria-hidden="true" size={17} /><span>Download data</span>
          </a>
        </div>
      </header>
      <main id="research-main" tabIndex={-1} className="lab-width research-page">
        <section className="research-intro" data-enter>
          <p className="lab-kicker"><FlaskConical aria-hidden="true" size={15} /> Research protocol</p>
          <h1 className="research-title">Diagnosing stalled Ray requests</h1>
          <p>Can a model identify the cause of a scheduling stall from partial logs, cite the evidence, and abstain when the cause is ambiguous?</p>
        </section>
        <dl className="hero-evidence research-metrics">
          {metrics.map((metric) => (
            <div key={metric.label}><dt>{metric.label}</dt><dd>{metric.value} <small>{metric.detail}</small></dd></div>
          ))}
        </dl>

        <div className="research-body">
          <section>
            <p className="lab-kicker">Completed pilot</p>
            <h2>Real captures and a rules baseline</h2>
            <p>
              Ray 2.10.0 produced 16 single-node captures across nested reservations, temporary queues,
              capacity shortfalls, and healthy requests. Four captures informed development. The other 12
              were scored under both full and partial visibility. The partial view hides caller ownership,
              which makes two otherwise similar pending conditions indistinguishable.
            </p>
            {example && (
              <div className="research-log" aria-label="Example Ray trace">
                <div>Ray trace <span>{example.id} · full telemetry</span></div>
                {Object.entries(example.lines).map(([id, line]) => (
                  <pre key={id}><span>{id}</span><code>{line}</code></pre>
                ))}
              </div>
            )}
          </section>
          <section>
            <p className="lab-kicker">Proposed Kimi evaluation</p>
            <h2>Test the model on messier logs</h2>
            <p>
              Give Kimi and the rules baseline the same input. Measure label accuracy, supporting evidence,
              false deadlock alarms, and abstention. The next dataset will vary log formats, mix records from
              multiple jobs, and use independent runtime captures to test whether either method generalizes.
              Kimi inference is pending.
            </p>
            <div className="hero-actions">
              <a className="lab-button" href="/research/data" download="nestedtune-ray-pilot.json">
                Download pilot evidence <ArrowDownToLine size={16} aria-hidden="true" />
              </a>
              <a className="lab-button lab-button-secondary" href="https://github.com/ray-project/ray/issues/47439">
                Read the Ray issue <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
