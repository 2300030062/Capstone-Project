"use client";

import { useState } from "react";
import { ArrowDown, ArrowRight, Cpu, GitBranch } from "lucide-react";
import reproduction from "../../research/source-reproduction.json";

export function ResearchHero() {
  const [showRequest, setShowRequest] = useState(true);
  return (
    <section className="research-hero lab-width" id="overview" data-enter>
      <div className="hero-split">
        <div className="hero-copy">
          <p className="lab-kicker"><span /> Distributed systems research</p>
          <h1>What stalls a <em>Ray trial?</em></h1>
          <p className="hero-description">
            Reproduce a nested scheduling deadlock, inspect the CPU reservations, and see how
            admission checks change the outcome.
          </p>
          <div className="hero-actions">
            <a className="lab-button" href="#simulator">Open simulator <ArrowDown size={16} aria-hidden="true" /></a>
            <a className="lab-button lab-button-secondary" href="/research">Read the study <ArrowRight size={16} aria-hidden="true" /></a>
          </div>
        </div>

        <div className="trace-frame app-frame" data-visual>
          <div className="trace-header">
            <span><GitBranch size={16} aria-hidden="true" /> Ray issue #47439</span>
            <span className="trace-version">Ray {reproduction.ray_version}</span>
          </div>
          <div className="trace-body">
            <div className="trace-heading">
              <strong>CPU reservation</strong>
              <span>4 logical CPUs</span>
            </div>
            <div className="trace-plot">
              <div className="trace-reservation">Parent placement group <span>PACK</span></div>
              <div className="trace-cpus" aria-label="One CPU in use and three stranded, all reserved by the parent">
                {["In use", "Stranded", "Stranded", "Stranded"].map((state, index) => (
                  <div className={index ? "trace-cell stranded" : "trace-cell in-use"} key={index}>
                    <Cpu size={20} aria-hidden="true" />
                    <span>CPU {index + 1}</span>
                    <small>{state}</small>
                  </div>
                ))}
              </div>
              <div className="trace-connector" aria-hidden="true"><ArrowDown size={16} /></div>
              <div className="trace-request" aria-live="polite">
                <span>{showRequest ? "Nested trainer · 3 CPU requested" : "Parent · 4 CPU reserved"}</span>
                <strong className={showRequest ? "trace-pending" : "trace-created"}>
                  {showRequest ? "PENDING" : "CREATED"}
                </strong>
              </div>
            </div>
            <button type="button" className="trace-toggle" onClick={() => setShowRequest(!showRequest)}>
              {showRequest ? "Inspect parent reservation" : "Inspect nested request"} <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
      <dl className="hero-evidence">
        <div><dt>Real Ray observation</dt><dd>{reproduction.wait_time_seconds.toFixed(1)} <small>seconds pending</small></dd></div>
        <div><dt>Simulator benchmark</dt><dd>7/12 <small>trials completed with Guard</small></dd></div>
        <div><dt>Guard simulation outcome</dt><dd>0 <small>unresolved trials</small></dd></div>
      </dl>
    </section>
  );
}
