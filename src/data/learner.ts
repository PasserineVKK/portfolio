import type { ImageMetadata } from 'astro';
import harnessCert from '../assets/learner/harness-cert.jpg';
import harness1 from '../assets/learner/harness-1.jpg';
import harness2 from '../assets/learner/harness-2.jpg';
import harness3 from '../assets/learner/harness-3.jpg';
import rawSlot1 from '../content/learner-notes/harness-slot1.txt?raw';
import rawSlot2 from '../content/learner-notes/harness-slot2.txt?raw';
import rawSlot3 from '../content/learner-notes/harness-slot3.txt?raw';

export interface LearnerGalleryCard {
  id: string;
  number: string;
  status: 'completed' | 'upcoming';
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  href?: string;
  casualSummary: string;
  tags: string[];
  image?: {
    src: ImageMetadata;
    alt: string;
  };
}

export interface StickyNoteItem {
  id: string;
  slotLabel: string;
  title: string;
  casualBlurb: string;
  tone: 'pink' | 'blue' | 'warm';
  tilt: string;
  rawText: string;
}

export interface BoardVisualItem {
  id: string;
  kind: 'certificate' | 'photo';
  label: string;
  caption: string;
  meta: string;
  src: ImageMetadata;
  alt: string;
  tilt: string;
}

export const learnerGalleryCards: LearnerGalleryCard[] = [
  {
    id: 'harness-engineering',
    number: '01',
    status: 'completed',
    title: 'Hands-on AI for Harness Engineering',
    issuer: 'FPT University',
    date: 'Dec 2026',
    credentialId: 'AHE-FA26-009',
    href: '/learner/harness-engineering/',
    casualSummary:
      'Three sessions going from "the model is the horse, the harness is the reins" to tinkering with DeepSeek Harness, dodging context rot, and asking when an agent should escalate instead of pretending it is done.',
    tags: [],
    image: {
      src: harness1,
      alt: 'Văng Khánh Khuyên and classmates holding their Hands-on AI for Harness Engineering certificates at FPT University',
    },
  },
];

export const harnessCertificate = {
  courseTitle: 'Hands-on AI for Harness Engineering',
  recipient: 'Văng Khánh Khuyên',
  studentId: 'SE200481',
  issuer: 'FPT University — Faculty of Software Engineering',
  signedBy: 'Nguyễn Thị Cẩm Hương, Ph.D (Dean, Faculty of Software Engineering)',
  certificateId: 'AHE-FA26-009',
  issueDate: 'December 4, 2026',
  runtimeStudied: 'DeepSeek Harness (dsh v0.2.3-alpha.2)',
  format: '3 Sessions · Theory, Live Demo, Hands-on Lab & Capstone',
};

export const harnessStickyNotes: StickyNoteItem[] = [
  {
    id: 'note-slot-1',
    slotLabel: 'NOTE 01 · BUỔI 1',
    title: 'Recap Buổi 1',
    casualBlurb: 'Ngựa & dây cương, đổi ruột model, DeepSeek harness, context rot & mấy câu hỏi để dành.',
    tone: 'pink',
    tilt: '-2.8deg',
    rawText: rawSlot1,
  },
  {
    id: 'note-slot-2',
    slotLabel: 'NOTE 02 · BUỔI 2',
    title: 'Recap Buổi 2',
    casualBlurb: 'Vai trò SWE thời AI, capstone, unit test vs model review, và Error-driven Recovery.',
    tone: 'blue',
    tilt: '-1.6deg',
    rawText: rawSlot2,
  },
  {
    id: 'note-slot-3',
    slotLabel: 'NOTE 03 · BUỔI 3',
    title: 'Recap Buổi 3',
    casualBlurb: 'Open SDLC skill, Orca ADE (so với Antigravity), và Agent Escalation: "Tôi không làm được".',
    tone: 'warm',
    tilt: '2.4deg',
    rawText: rawSlot3,
  },
];

export const harnessBoardVisuals: BoardVisualItem[] = [
  {
    id: 'visual-cert',
    kind: 'certificate',
    label: 'Certificate of Completion',
    caption: 'Hands-on AI for Harness Engineering — FPT University (ID: AHE-FA26-009, Issued Dec 4, 2026)',
    meta: 'FPT University · AHE-FA26-009',
    src: harnessCert,
    alt: 'Official FPT University Certificate of Completion for Hands-on AI for Harness Engineering awarded to Văng Khánh Khuyên on December 4, 2026',
    tilt: '-0.6deg',
  },
  {
    id: 'visual-photo-1',
    kind: 'photo',
    label: 'Certificate Day',
    caption: 'Holding our completion certificates in front of the Harness Engineering slide deck at FPT University.',
    meta: 'Photo 01 · Closing Session',
    src: harness1,
    alt: 'Văng Khánh Khuyên and classmates holding their Hands-on AI for Harness Engineering certificates at FPT University',
    tilt: '2.2deg',
  },
  {
    id: 'visual-photo-2',
    kind: 'photo',
    label: 'Hands-on Lab',
    caption: 'Walking through live agent runs and harness configuration with the instructor during lab time.',
    meta: 'Photo 02 · Live Lab',
    src: harness2,
    alt: 'Instructor reviewing laptop screen with students during the Hands-on AI for Harness Engineering lab session',
    tilt: '2.6deg',
  },
  {
    id: 'visual-photo-3',
    kind: 'photo',
    label: 'Mentor Walkthrough',
    caption: 'Debugging workflows and inspecting outputs together at the table.',
    meta: 'Photo 03 · Pair Review',
    src: harness3,
    alt: 'Instructor pointing to code and outputs on a student laptop during the Harness Engineering workshop',
    tilt: '-1.9deg',
  },
];

export const harnessFormalStudy = {
  eyebrow: 'Formal Study Notes · Synthesized from 3 Course Slide Decks',
  headline: 'What I Learned in Hands-on AI for Harness Engineering',
  lead: 'A structured engineering breakdown of the concepts, architectures, and operational safeguards covered across Day 1 Session 1 (Harness Fundamentals), Day 1 Session 2 (Agent Loop, Tools & Session Logs), and the Harness Creator Architecture module.',

  failureModes: [
    {
      symptom: '01 · Misunderstood Goal',
      manifestation: 'Edits the wrong files or adds unrequested features.',
      rootCause: 'Missing specification and scope boundaries outside the model.',
    },
    {
      symptom: '02 · Missing Tools',
      manifestation: 'Fabricates file contents because it cannot inspect real artifacts.',
      rootCause: 'No real execution environment or filesystem access.',
    },
    {
      symptom: '03 · Unverified Claims',
      manifestation: 'Reports "Done" while tests are still failing.',
      rootCause: 'No post-action sensor feeding real verification back to the model.',
    },
    {
      symptom: '04 · Hallucination',
      manifestation: 'Invokes plausible-sounding APIs that do not exist.',
      rootCause: 'Incomplete, stale, or noisy context selection.',
    },
    {
      symptom: '05 · Compounding Errors',
      manifestation: 'A wrong assumption at step 3 derails steps 4 through 20.',
      rootCause: 'No feedback loop between sequential execution steps.',
    },
    {
      symptom: '06 · Lost State',
      manifestation: 'Starts over from scratch when a new session opens.',
      rootCause: 'No persistent state recorded outside the ephemeral chat window.',
    },
  ],

  disciplineComparison: [
    {
      level: 'Level 01',
      name: 'Prompt Engineering',
      question: 'How do we phrase instructions to the model?',
      unit: 'Single instruction or template (1 model call)',
      techniques: 'Roles, few-shot examples, chain-of-thought, output formatting',
      metric: 'Response sounds aligned with intent',
      limit: 'Fragile on long multi-step tasks; cannot verify or execute actions',
    },
    {
      level: 'Level 02',
      name: 'Context Engineering',
      question: 'What information does the model see in this call?',
      unit: 'Context window assembled per turn',
      techniques: 'RAG, targeted file loading, AGENTS.md, skills, /compact, memory',
      metric: 'Grounded answers with fewer hallucinations',
      limit: 'Still does not control real tool execution or side effects',
    },
    {
      level: 'Level 03',
      name: 'Harness Engineering',
      question: 'What governed environment does the model operate inside?',
      unit: 'Multi-step loop: tools, checks, state, guards, approvals',
      techniques: 'Typed tool schemas, sandbox, monotonic guards, automated tests, JSONL logs, replay',
      metric: 'Verified, safe, repeatable execution outcomes',
      limit: 'Higher setup cost; overkill for simple one-shot Q&A',
    },
  ],

  sixDefenseLayers: [
    {
      layer: 'Layer 01 · Constraints (Prompt & Spec)',
      mechanism: 'system-prompt, agent-instructions',
      example: 'Automatically injects AGENTS.md rules and Definition of Done into every turn.',
    },
    {
      layer: 'Layer 02 · Execution Tools',
      mechanism: 'ctx.tools',
      example: 'Controlled read, write, edit, and bash capabilities with typed argument schemas.',
    },
    {
      layer: 'Layer 03 · Validation & Guardrails',
      mechanism: 'tool pipeline, monotonic guards',
      example: 'read-before-edit checks, timeouts, and deny rules that cannot be overridden once triggered.',
    },
    {
      layer: 'Layer 04 · State Management',
      mechanism: 'Session log JSONL (~/.dsh/sessions)',
      example: 'Append-only event log; deriveMessages() reconstructs model context cleanly on demand.',
    },
    {
      layer: 'Layer 05 · Feedback Loop',
      mechanism: 'tool/result, HarnessError, reminders',
      example: 'Tool failures return structured errors to the model instead of crashing the session.',
    },
    {
      layer: 'Layer 06 · Human Gate',
      mechanism: 'ctx.approval, sandbox (fail-closed)',
      example: 'Risky actions pause for human review; without explicit approval (allowed-once), execution is denied.',
    },
  ],

  principleGroups: [
    {
      pillar: 'Foundations (3)',
      principles: [
        { code: '#01', name: 'Harness-first', summary: 'Improve the harness before blaming or upgrading to a costlier model.' },
        { code: '#02', name: 'Harnessability', summary: 'Structure repos so agents can read, run, and verify them reliably (AGENTS.md, init.sh).' },
        { code: '#06', name: 'Spec-as-source', summary: 'Keep specifications versioned as first-class repository artifacts (feature_list.json).' },
      ],
    },
    {
      pillar: 'Control (4)',
      principles: [
        { code: '#08', name: 'App-owned control', summary: 'The model proposes; the harness owns the loop, step budget, and execution rights.' },
        { code: '#03', name: 'Channel agnostic', summary: 'Web UI, CLI, SDK, and ACP share one unified Cordis control backbone.' },
        { code: '#07', name: 'Human control points', summary: 'Place fail-closed human approval gates at high-impact boundaries — not everywhere.' },
        { code: '#09', name: 'Small & focused', summary: 'Decompose large tasks across scoped subagents instead of one bloated thread.' },
      ],
    },
    {
      pillar: 'Information (3)',
      principles: [
        { code: '#10', name: 'Context ownership', summary: 'Harness curates what enters RAM via deriveMessages(), on-demand skills, and /compact.' },
        { code: '#05', name: 'Guide & Sensor', summary: 'Combine feedforward Guides before action with feedback Sensors after action.' },
        { code: '#11', name: 'Structured output', summary: 'Enforce schemas and typed events so machines can validate outputs deterministically.' },
      ],
    },
    {
      pillar: 'Operations (3)',
      principles: [
        { code: '#12', name: 'Traceable state', summary: 'Everything the model sees is logged in JSONL so sessions can resume without losing constraints.' },
        { code: '#04', name: 'Production controllability', summary: 'Support observability, retry, replay, and clean recovery on interrupted runs.' },
        { code: '#13', name: 'Error as feedback', summary: 'Every failure becomes both immediate recovery signal and a permanent harness upgrade.' },
      ],
    },
  ],

  minimalSkeleton: [
    { path: 'AGENTS.md', principle: 'Guide · Spec-as-source', role: 'Auto-loaded instructions, commands, and Definition of Done.' },
    { path: 'init.sh', principle: 'Harnessability · Sensor', role: 'Bootstraps environment and runs verification checks before sign-off.' },
    { path: 'feature_list.json', principle: 'Spec · Structured output', role: 'Machine-checkable requirements list with explicit passes: bool flags.' },
    { path: 'progress.md', principle: 'Traceable state · Handoff', role: 'Cross-session journal recording progress, evidence, and next steps.' },
    { path: '.dsh/skills/verify/SKILL.md', principle: 'Context ownership', role: 'On-demand verification playbook loaded only when needed to avoid context rot.' },
    { path: 'harness/cordis.yml & guard.mjs', principle: 'App control · Human gate', role: 'Plugin wiring and pre-execute hook returning deny or ask on unsafe commands.' },
  ],

  runtimePillars: [
    {
      code: '01',
      title: 'Session → Turn → Step Loop',
      body: 'A Session holds multiple Turns (turn/start → turn/end), and each Turn runs one or more Steps (step/start → step/end). Before every step, deriveMessages() rebuilds context from disk; the loop terminates only when the model emits a final response with no further tool call (unless a turn-stopping hook requests continuation).',
    },
    {
      code: '02',
      title: 'Tool Call ≠ Tool Result (3 Levels of Success)',
      body: 'Distinguish (1) Tool Execution — did bash run? — from (2) Command Result — did tests exit 0? — and (3) Task Completion — were all acceptance criteria satisfied? Deterministic code/unit tests guard exact logic, while LLM-based evaluation handles unstructured inputs like prose, plans, or UX feedback.',
    },
    {
      code: '03',
      title: 'Error-driven Recovery & Agent Escalation',
      body: 'Tool errors (e.g., Target text not found) flow back to the model as structured feedback in a closed Act → Observe → Adapt → Verify loop. When repeated retries stall or a task is safer or cheaper for a human, well-designed harnesses use Agent Escalation (adjustable autonomy) instead of allowing silent workarounds.',
    },
    {
      code: '04',
      title: 'Don’t Trust the Claim. Inspect the Evidence.',
      body: 'Never accept an assistant’s text summary alone. Verify every outcome against Three Sources of Evidence: (1) Session Log (session.v4.jsonl) for what actually executed, (2) Git Diff for exact code scope changed, and (3) Test Results for runtime behavior.',
    },
    {
      code: '05',
      title: 'Session State vs. Project State Handoff',
      body: 'Session State (session.v4.jsonl) tracks what happened inside one run for resume and debugging. Project State (AGENTS.md, feature_list.json, progress.md, code, tests) captures where the project stands so a brand-new session — or another agent — can continue cleanly without context rot.',
    },
  ],

  sevenLayerFramework: [
    { step: 'L1', name: 'Contract', desc: 'Define exact task, scope boundaries, allowed actions, and acceptance criteria before writing code.' },
    { step: 'L2', name: 'Skills & Shared Rules', desc: 'Reusable procedural guidance and stopping conditions (advises the model; does not enforce permissions).' },
    { step: 'L3', name: 'Context & Roles', desc: 'Curated sources of truth, scoped role separation, and least-privilege context ownership.' },
    { step: 'L4', name: 'Capability & Adapter', desc: 'Bounded host/client plugins and runtime adapters with strict input/output contracts and cancellation support.' },
    { step: 'L5', name: 'HITL & Guards', desc: 'Propose (freeze payload + digest + revision) → Review (question service) → Execute only if proposal stays valid.' },
    { step: 'L6', name: 'State & Audit', desc: 'Run state with Revision CAS rejecting stale mutations; crashes after start require explicit human recovery.' },
    { step: 'L7', name: 'Verify & Handoff', desc: 'Check all 3 evidence levels — Source + Test, Live Tool Execution, and User/GUI Acceptance — before declaring done.' },
  ],

  casualTakeaways: [
    {
      label: 'On custom harnesses vs. plugins',
      note: 'Right after Session 1 I wrote down a skeptical question: most custom "harnesses" are really plugins or customizations sitting on top of battle-tested harnesses (like DeepSeek Harness, Claude Code, or Codex) rather than full replacements built from scratch. The Harness Creator module confirmed that exact intuition: reuse existing capabilities first, and only write a new plugin when a capability is genuinely missing.',
    },
    {
      label: 'On multi-role workflows & ADEs',
      note: 'Across both the Open SDLC skill and Orca ADE, the biggest shift is moving from "chatting to write code" to orchestrating roles and verifying real evidence (GitHub issues, diffs, screenshots, and tests). Personally, I still prefer keeping direct visibility over code and debugging in Antigravity rather than abstracting the codebase completely away.',
    },
    {
      label: 'On Agent Escalation',
      note: 'A trustworthy agent is not one that forces its way through every task or cheats tests to claim victory — it knows when to stop and say "I cannot do this safely, or a single human click is faster." At the same time, guardrails and boundaries must stay tuned so the agent neither over-escalates out of laziness nor oversteps its authority.',
    },
  ],
};
