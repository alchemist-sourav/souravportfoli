import React from 'react';

function WindowBar({ label, light = false }) {
  return (
    <div className={`visual-windowbar ${light ? 'visual-windowbar--light' : ''}`}>
      <div className="window-dots"><i /><i /><i /></div>
      <span>{label}</span>
      <span className="window-status">LIVE VIEW</span>
    </div>
  );
}

function ChiefVisual() {
  return (
    <div className="project-art project-art--chief">
      <div className="chief-window">
        <WindowBar label="CHIEF OF STAFF / WORKSPACE" />
        <div className="chief-layout">
          <aside className="chief-sidebar"><b>CS.</b><span className="is-active">Overview</span><span>My tasks</span><span>Memory</span><span>Approvals</span></aside>
          <div className="chief-main">
            <div className="chief-heading"><div><small>MONDAY / DAILY BRIEF</small><strong>Good morning, Sourav.</strong></div><span className="chief-avatar">S</span></div>
            <div className="chief-statrow"><div><small>OPEN TASKS</small><b>08</b></div><div><small>NEEDS APPROVAL</small><b className="blue-text">02</b></div><div><small>COMPLETED</small><b>14</b></div></div>
            <div className="chief-bottom"><div><small>PRIORITY QUEUE</small><span className="queue-line"><i /> Review agent workflow</span><span className="queue-line"><i /> Prepare project update</span></div><div className="approval-mini"><small>APPROVAL GATE</small><b>Awaiting your decision</b><span>Review action <span>↗</span></span></div></div>
          </div>
        </div>
      </div>
      <div className="art-caption"><span>01 / AGENTIC WORKFLOWS</span><span>TOOLS → APPROVAL → ACTION</span></div>
    </div>
  );
}

function NeethiVisual() {
  return (
    <div className="project-art project-art--neethi">
      <div className="neethi-paper"><div className="paper-label">NEETHI / LEGAL KNOWLEDGE</div><b>Indian legal<br />information, made<br /><em>more accessible.</em></b><div className="paper-lines"><i /><i /><i /><i /></div><div className="paper-cite"><span>01</span> Source-grounded response</div></div>
      <div className="neethi-orbit"><span className="orbit-node orbit-node--one">DOC</span><span className="orbit-node orbit-node--two">RAG</span><span className="orbit-node orbit-node--three">LLM</span><div className="orbit-center">N</div></div>
      <div className="art-caption"><span>02 / LEGAL TECH</span><span>DOCUMENT → RETRIEVAL → ANSWER</span></div>
    </div>
  );
}

function OpportunityVisual() {
  return (
    <div className="project-art project-art--opportunity">
      <WindowBar label="OPPORTUNITYHUNTER / DISCOVER" />
      <div className="opportunity-head"><div><small>YOUR NEXT MOVE</small><b>Opportunities worth exploring.</b></div><span className="opportunity-filter">FILTERS ↗</span></div>
      <div className="opportunity-results">
        <div className="opportunity-row"><div className="opportunity-logo logo-blue">G</div><div><b>Graduate AI Fellowship</b><small>Research · Remote · India</small></div><strong>94%</strong></div>
        <div className="opportunity-row"><div className="opportunity-logo logo-peach">S</div><div><b>Software Engineering Intern</b><small>Internship · Bengaluru</small></div><strong>88%</strong></div>
        <div className="opportunity-row"><div className="opportunity-logo logo-green">R</div><div><b>Open-source Research Grant</b><small>Grant · Global</small></div><strong>82%</strong></div>
      </div>
      <div className="art-caption"><span>03 / DISCOVERY & MATCHING</span><span>FIND → VERIFY → MATCH</span></div>
    </div>
  );
}

function AlchemistOSVisual() {
  return (
    <div className="project-art project-art--os">
      <WindowBar label="ALCHEMIST OS / LOCAL INSTANCE" />
      <div className="os-shell">
        <div className="os-prompt"><span>alchemist@local</span> <b>~</b> <span>$</span> initialise assistant</div>
        <div className="os-response"><i>●</i> Planner connected <span>READY</span></div>
        <div className="os-response"><i>●</i> Tool registry loaded <span>12 TOOLS</span></div>
        <div className="os-response"><i>●</i> Memory store attached <span>SQLITE</span></div>
        <div className="os-input"><span>›</span> What should we work on today?<b>_</b></div>
      </div>
      <div className="art-caption"><span>04 / PERSONAL AI ASSISTANT</span><span>PLAN · TOOLS · MEMORY</span></div>
    </div>
  );
}

function CivoraVisual() {
  return (
    <div className="project-art project-art--civora">
      <div className="civora-top"><span>CIVORA / PROJECT INTELLIGENCE</span><span>CONCEPT STUDY 01</span></div>
      <div className="civora-map">
        <div className="civora-grid" />
        <svg viewBox="0 0 420 170" preserveAspectRatio="none" aria-hidden="true"><path d="M15 120 L92 94 L155 110 L221 48 L298 72 L398 23" /><path d="M15 150 L93 127 L159 141 L225 82 L301 104 L398 54" /></svg>
        <span className="map-point point-a">A</span><span className="map-point point-b">B</span><span className="map-point point-c">C</span>
      </div>
      <div className="civora-metrics"><div><small>RISK INDEX</small><b>0.24</b></div><div><small>COST SIGNAL</small><b>Stable</b></div><div><small>DATA LAYERS</small><b>03</b></div></div>
      <div className="art-caption"><span>05 / CIVIL ENGINEERING</span><span>RESEARCH CONCEPT</span></div>
    </div>
  );
}

function RedteamVisual() {
  return (
    <div className="project-art project-art--redteam">
      <div className="redteam-head"><span>AI_REDTEAM / EVALUATION RUN</span><b>SESSION 04</b></div>
      <div className="redteam-score"><div><small>ASSESSMENT STATUS</small><strong>Threat surface review</strong></div><div className="risk-score"><b>03</b><small>FINDINGS</small></div></div>
      <div className="redteam-list"><div><i className="risk-high" /><span>Prompt injection</span><b>HIGH</b></div><div><i className="risk-med" /><span>Data exposure</span><b>MEDIUM</b></div><div><i className="risk-low" /><span>Output validation</span><b>LOW</b></div></div>
      <div className="art-caption"><span>06 / LLM SECURITY</span><span>PROBE → EVALUATE → REPORT</span></div>
    </div>
  );
}

const visuals = {
  chief: ChiefVisual,
  neethi: NeethiVisual,
  opportunity: OpportunityVisual,
  os: AlchemistOSVisual,
  civora: CivoraVisual,
  redteam: RedteamVisual,
};

export default function ProjectVisual({ type }) {
  const Visual = visuals[type] || ChiefVisual;
  return <Visual />;
}
