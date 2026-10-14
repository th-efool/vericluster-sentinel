# VeriCluster Sentinel

**A dashboard prototype for multi-agent AI-output verification, risk review, and policy governance.**

[![React](https://img.shields.io/badge/React-18-149eca?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vitest](https://img.shields.io/badge/Tests-Vitest-6E9F18?logo=vitest&logoColor=white)](https://vitest.dev/)
[![Playwright](https://img.shields.io/badge/E2E-Playwright-2EAD33?logo=playwright&logoColor=white)](https://playwright.dev/)
[![License](https://img.shields.io/badge/License-Not_specified-lightgrey)](#license)

VeriCluster Sentinel explores how AI-generated responses could be reviewed before release through a structured, multi-agent governance workflow. Its interface brings review status, risk categories, policy decisions, violations, and audit information into a single operator-facing workspace.

> **Project status:** Prototype / demonstration UI. Current screens include hard-coded sample metrics and in-browser simulation logic. The repository should not be treated as a production safety layer or as evidence of real-world detection accuracy.

## Overview

As AI-generated content is integrated into applications, teams need ways to inspect outputs for factual uncertainty, privacy concerns, bias, harmful content, and policy violations. VeriCluster Sentinel presents a monitoring-console concept for making those checks and their resulting decisions easier to inspect.

The project models a workflow in which an input is evaluated by specialized checks, findings are classified, and the overall result is represented as **approved**, **flagged**, or **blocked**. The current implementation is primarily a front-end prototype: it demonstrates the operator experience and example decision flow, not a fully connected verification backend.

## Interface Areas

- **System dashboard** — summary cards, risk indicators, decision distribution, agent status, and a sample threat feed.
- **Live monitor** — submit a sample prompt and inspect a simulated validation pipeline with agent-level verdicts and an overall decision.
- **Audit logs** — inspect example event records, decisions, confidence values, processing stages, and latency fields.
- **Violations** — review illustrative findings, severity, category, triggering agent, and associated input.
- **Agent registry** — view the proposed responsibilities and example metrics for verification, risk, policy, bias, and PII checks.
- **Policy workspace** — inspect example rules that map findings and thresholds to actions such as flagging or blocking.
- **Settings** — view prototype configuration fields for model endpoints, thresholds, timeouts, and related parameters.

The values shown in the interface are illustrative unless backed by a connected implementation and measured test data.

## Conceptual Review Flow

```text
Input
  |
  v
Specialized checks
  |-- Factual verification
  |-- Risk analysis
  |-- Policy compliance
  |-- Bias review
  |-- PII screening
  |
  v
Aggregate findings
  |
  v
Policy decision
  |-- APPROVED
  |-- FLAGGED
  |-- BLOCKED
  |
  v
Review / audit interface
```

This diagram describes the product concept, not a claim that every stage is currently wired to a live model or external service.

## Technology Stack

| Technology | Role |
|---|---|
| React 18 | Component-based UI |
| TypeScript | Static typing for application code |
| Vite | Development server and production bundler |
| Tailwind CSS | Utility-first styling |
| shadcn/ui and Radix UI | Reusable interface primitives |
| React Router | Client-side page navigation |
| TanStack Query | Server-state/query infrastructure |
| Framer Motion | UI transitions and animation |
| Recharts | Charting dependency |
| Vitest and Testing Library | Unit/component test tooling |
| Playwright | Browser end-to-end test tooling |

## Getting Started

### Prerequisites

- Node.js (a current LTS release is recommended)
- npm, which is used by the included `package-lock.json`

### Install

```bash
git clone https://github.com/th-efool/vericluster-sentinel.git
cd vericluster-sentinel
npm install
```

### Run locally

```bash
npm run dev
```

Vite prints the local development URL in the terminal. The project configuration uses port `8080` by default.

### Production build

```bash
npm run build
npm run preview
```

### Quality checks

```bash
npm run lint
npm test
```

Playwright is configured in the repository; run browser tests using the relevant Playwright command and ensure the required browser binaries are installed.

## Project Structure

```text
.
├── public/               # Static assets
├── src/
│   ├── components/       # Shared UI and layout components
│   ├── hooks/            # Reusable React hooks
│   ├── lib/              # Utilities
│   ├── pages/            # Dashboard and product views
│   ├── test/             # Test setup and test files
│   ├── App.tsx            # Routing and application providers
│   └── main.tsx           # Application entry point
├── playwright.config.ts  # Playwright configuration
├── vitest.config.ts      # Vitest configuration
├── vite.config.ts        # Vite configuration
└── package.json          # Scripts and dependencies
```

## Current Scope and Limitations

The current repository is a UI prototype, with important boundaries:

- The live-monitor decisions are generated by local prompt-matching simulation logic rather than a demonstrated live model-verification service.
- Dashboard figures, agent scores, violations, logs, and policy examples are hard-coded demonstration data.
- The visible settings form does not establish that values are persisted or connected to a backend.
- The presence of audit and policy screens does not by itself provide durable audit storage, enforcement guarantees, or compliance certification.
- Displayed confidence and risk values are illustrative and should not be interpreted as calibrated or benchmarked performance measurements.

A production implementation would require an explicit service/API layer, model-provider integration, robust evaluation datasets, configurable policy execution, secure secrets handling, durable and access-controlled audit storage, observability, and threat-model-driven testing.

## Roadmap

Potential next steps for moving from demonstration to a working system:

- [ ] Define typed API contracts for input submission, agent findings, final decisions, and audit records.
- [ ] Replace local simulation with configurable verifier and policy services.
- [ ] Make thresholds and policy actions functional, validated, and persisted.
- [ ] Add deterministic test cases for false positives, false negatives, conflicting verdicts, and uncertain inputs.
- [ ] Add privacy-aware audit retention and access controls before storing user inputs.
- [ ] Clearly distinguish live telemetry from fixture and demo data throughout the interface.
- [ ] Add CI checks for linting, tests, and production builds.

## Contributing

Contributions are welcome. For substantive changes, open an issue describing the problem or proposed behavior before submitting a pull request. Keep changes focused, include tests where appropriate, and update documentation when behavior or setup instructions change.

## Security

Do not submit secrets, API keys, private user data, or sensitive production prompts in issues or pull requests. Until a backend, access model, and data-retention behavior are implemented and reviewed, do not use this prototype to make production safety or compliance decisions.

## License

No license is currently specified in the repository. Unless a license is added, others should not assume permission to redistribute or reuse the code. Add a license file before inviting external reuse under explicit terms.

---

**Repository:** [th-efool/vericluster-sentinel](https://github.com/th-efool/vericluster-sentinel)
