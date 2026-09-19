export type Primitive = {
  id: string;
  capability: string;
  provider: string;
  category: "agent" | "tool" | "workflow" | "program" | "specialist" | "evidence";
  cost: string;
  eligibility: string;
  constraints: string[];
  reliability: "verified" | "observed" | "declared";
  integrations: string[];
  evidence: string;
};

export type Workstream = {
  id: string;
  title: string;
  objective: string;
  owner: "Founder" | "AI agent" | "Specialist" | "Shared";
  status: "active" | "blocked" | "queued" | "done";
  due: string;
  approval: "required" | "not-required";
};

export const ventureSnapshot = {
  phase: "Customer discovery",
  objective: "Validate enterprise design-partner demand",
  progress: "3 of 5 target conversations completed",
  primaryRisk: "No repeatable buyer pain signal yet",
  recommendedMove: "Deploy ICP interview workflow",
  resourceNeed: "2 enterprise sales advisors; 1 research agent",
  runwayImpact: "Low",
  nextMilestone: "Five qualified design-partner calls",
  evidenceGap: "Two additional interviews with comparable buyer pain",
};

export const blueprintDefaults = {
  ventureName: "PlatFormula.ONE",
  thesis: "Configurable venture manufacturing infrastructure",
  category: "Founder infrastructure / venture operations",
  stage: "Founder’s Series MVP",
  geography: "United States",
  customer: "Early-stage founders and venture teams",
  budget: "Constrained; prefer existing credits and usage-based services",
  horizon: "21 days",
  constraints: "Human approval for consequential actions; evidence required for recommendations",
};

export const primitives: Primitive[] = [
  {
    id: "research.customer-intel",
    capability: "Customer intelligence research",
    provider: "Research agent",
    category: "agent",
    cost: "Usage-based",
    eligibility: "Available to active venture workspace",
    constraints: ["Source attribution required", "No unsupported claims"],
    reliability: "observed",
    integrations: ["Evidence & Memory", "Execution Room"],
    evidence: "Source-backed interview and market research packet",
  },
  {
    id: "workflow.icp-interview",
    capability: "ICP interview workflow",
    provider: "PlatFormula workflow",
    category: "workflow",
    cost: "Included",
    eligibility: "Defined ICP required",
    constraints: ["Founder approval before outreach", "Interview notes must be captured"],
    reliability: "verified",
    integrations: ["Venture Blueprint", "ThreadLocker"],
    evidence: "Interview plan, transcript links, decision record",
  },
  {
    id: "tool.crm-enrichment",
    capability: "CRM enrichment",
    provider: "Connector-selected CRM primitive",
    category: "tool",
    cost: "Existing plan or usage-based",
    eligibility: "CRM connection required",
    constraints: ["Least-privilege access", "No autonomous sending"],
    reliability: "declared",
    integrations: ["Execution Room"],
    evidence: "Provider capability and permission record",
  },
  {
    id: "specialist.enterprise-sales",
    capability: "Enterprise sales advisory",
    provider: "Human specialist network",
    category: "specialist",
    cost: "Scoped engagement",
    eligibility: "Founder-approved budget",
    constraints: ["Availability varies", "Conflict check required"],
    reliability: "declared",
    integrations: ["Execution Room", "Capital & Programs"],
    evidence: "Advisor profile, scope, outcome record",
  },
  {
    id: "evidence.threadlocker",
    capability: "Decision/workstream history",
    provider: "ThreadLocker",
    category: "evidence",
    cost: "Local",
    eligibility: "Workspace enabled",
    constraints: ["Canonical-state separation", "Append provenance"],
    reliability: "declared",
    integrations: ["Evidence & Memory"],
    evidence: "Normalized work-thread with provenance chain",
  },
  {
    id: "evidence.piecepipe",
    capability: "Diligence-ready package assembly",
    provider: "PiecePipe",
    category: "evidence",
    cost: "Local",
    eligibility: "Complete input pieces required",
    constraints: ["Fail closed on missing piece", "Hash and order verification"],
    reliability: "declared",
    integrations: ["Evidence & Memory", "Capital & Programs"],
    evidence: "Verified package manifest and content hashes",
  },
  {
    id: "program.accelerator-match",
    capability: "Accelerator and program matching",
    provider: "Program registry",
    category: "program",
    cost: "Varies by program",
    eligibility: "Stage and geography dependent",
    constraints: ["Eligibility must be verified", "Deadline freshness required"],
    reliability: "declared",
    integrations: ["Capital & Programs", "Venture Blueprint"],
    evidence: "Eligibility record and source links",
  },
];

export const workstreams: Workstream[] = [
  {
    id: "WS-021",
    title: "ICP interview sprint",
    objective: "Complete two additional qualified buyer interviews",
    owner: "Shared",
    status: "active",
    due: "Next 7 days",
    approval: "required",
  },
  {
    id: "WS-022",
    title: "Evidence normalization",
    objective: "Attach transcripts, sources, and rationale to discovery decisions",
    owner: "AI agent",
    status: "active",
    due: "Continuous",
    approval: "not-required",
  },
  {
    id: "WS-023",
    title: "Advisor routing",
    objective: "Identify two enterprise sales advisors matching current ICP",
    owner: "Founder",
    status: "queued",
    due: "After interview signal",
    approval: "required",
  },
  {
    id: "WS-024",
    title: "Fundraising motion",
    objective: "Prepare investor outreach",
    owner: "Founder",
    status: "blocked",
    due: "Evidence threshold not met",
    approval: "required",
  },
];

export const evidenceRecords = [
  { id: "EV-104", type: "Conversation", title: "Founder discovery synthesis", linkedTo: "WS-021", provenance: "AI export ingestion", status: "captured" },
  { id: "EV-105", type: "Source", title: "Enterprise workflow research", linkedTo: "research.customer-intel", provenance: "Source harvester", status: "attributed" },
  { id: "EV-106", type: "Decision", title: "Defer fundraising until discovery threshold", linkedTo: "WS-024", provenance: "ThreadLocker target", status: "decision" },
  { id: "EV-107", type: "Artifact", title: "Design-partner interview packet", linkedTo: "WS-021", provenance: "PiecePipe target", status: "package-ready" },
];

export const capitalPrograms = [
  { name: "Cloud credits", fit: "High", reason: "Extends runway without changing execution ownership", gate: "Eligibility verification" },
  { name: "Founder accelerator", fit: "Conditional", reason: "Useful only if program access accelerates current milestone", gate: "Deadline + cohort fit" },
  { name: "Strategic advisor", fit: "High", reason: "Directly addresses enterprise discovery bottleneck", gate: "Conflict + availability" },
  { name: "Institutional fundraising", fit: "Deferred", reason: "Discovery evidence threshold has not been reached", gate: "Five qualified conversations" },
];
