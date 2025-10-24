# Implementation Plan: Project Bootstrap

**Branch**: `001-project-bootstrap` | **Date**: 2025-01-23 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-project-bootstrap/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Create a workflow-first N8n development toolkit that enables developers to create, edit, test, and deploy N8n workflows as code with a Git-driven GitOps workflow. The system prioritizes workflow development (PRIMARY) with optional custom node support (SECONDARY). Key capabilities include local N8n instance setup, workflow JSON import/export, programmatic workflow generation, pre-commit validation, and automated deployment to self-hosted production N8n via GitHub Actions.

## Technical Context

**Language/Version**: Node.js 18+ / TypeScript 5.x (for N8n compatibility and optional custom nodes)
**Primary Dependencies**: 
- N8n (latest stable version for local and production)
- Docker / Docker Compose (for local N8n instance)
- n8n CLI tools (for workflow import/export)
- GitHub Actions (for CI/CD pipeline)
- Git hooks (husky or similar for pre-commit validation)

**Storage**: 
- File system (workflow JSON files in `/workflows/` directory)
- Git repository (version control for workflows and optional nodes)
- N8n database (SQLite for local, PostgreSQL for production - managed by N8n)

**Testing**: 
- Manual workflow execution testing in local N8n
- JSON schema validation for workflow structure
- Pre-commit hooks for validation
- Integration testing via workflow execution

**Target Platform**: 
- Local: macOS/Linux/Windows with Docker
- Production: Self-hosted N8n on cloud VM/container (Linux)

**Project Type**: Single project (development toolkit with scripts and configuration)

**Performance Goals**: 
- Workflow import/export: <10 seconds
- Local N8n startup: <2 minutes
- Deployment pipeline: <5 minutes end-to-end
- Hot-reload for custom nodes: <5 seconds

**Constraints**: 
- Must maintain N8n version parity between local and production
- Workflow JSON must be valid N8n format
- GitHub Actions for CI/CD (no other CI systems)
- Self-hosted N8n (not N8n Cloud)

**Scale/Scope**: 
- Support for unlimited workflows in version control
- Multiple developers working concurrently
- Production N8n instance handling workflow executions (scale managed by N8n itself)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### Principle I: Workflow-First Development ✅
- **Status**: PASS
- **Evidence**: Specification prioritizes workflows (P1-P3) over custom nodes (P4). 12 workflow requirements vs 7 custom node requirements. Workflows stored in `/workflows/` directory as primary artifact.

### Principle II: Git-Driven Workflow-as-Code ✅
- **Status**: PASS
- **Evidence**: Workflow JSON files are primary artifact in version control. FR-006 mandates `/workflows/` directory. FR-020 enforces conventional commits.

### Principle III: Test-Before-Push ✅
- **Status**: PASS
- **Evidence**: FR-007 mandates pre-commit hook validation. User Story 2 and 5 include local testing before push. SC-008 tracks 95%+ deployment success for tested workflows.

### Principle IV: Automated Deployment Pipeline ✅
- **Status**: PASS
- **Evidence**: User Story 6 covers automated deployment. FR-008 detects workflow changes (primary), FR-016 detects node changes (secondary). FR-021 includes rollback.

### Principle V: Environment Parity ✅
- **Status**: PASS
- **Evidence**: FR-023 mandates N8n version parity. SC-014 tracks 100% version matching. Technical context specifies same N8n version for local and production.

### Principle VI: Programmatic Workflow Generation ✅
- **Status**: PASS
- **Evidence**: User Story 3 dedicated to programmatic generation. FR-010 and FR-011 support generation with validation and templates. SC-006 tracks 100% validity of generated workflows.

**Overall Assessment**: ✅ ALL GATES PASS - No constitution violations. Project fully aligns with workflow-first principles.

## Project Structure

### Documentation (this feature)

```text
specs/[###-feature]/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)
<!--
  ACTION REQUIRED: Replace the placeholder tree below with the concrete layout
  for this feature. Delete unused options and expand the chosen structure with
  real paths (e.g., apps/admin, packages/something). The delivered plan must
  not include Option labels.
-->

```text
n8n-git-madness/
├── workflows/              # PRIMARY: N8n workflow JSON files
│   ├── example-workflow.json
│   └── monitoring-workflow.json
├── generators/             # Workflow generation scripts
│   ├── create-workflow.js
│   └── templates/
├── nodes/                  # SECONDARY: Custom nodes (only if needed)
│   └── CustomNode/
│       ├── CustomNode.node.ts
│       └── CustomNode.node.json
├── scripts/                # Development and deployment scripts
│   ├── setup.sh
│   ├── workflow-import.sh
│   ├── workflow-export.sh
│   └── deploy.sh
├── .github/
│   └── workflows/
│       └── deploy.yml      # GitHub Actions deployment pipeline
├── .husky/                 # Git hooks for pre-commit validation
│   └── pre-commit
├── docker-compose.yml      # Local N8n instance configuration
├── package.json            # Node.js dependencies and scripts
├── tsconfig.json           # TypeScript configuration (for custom nodes)
├── .n8nrc                  # N8n configuration
├── docs/                   # Documentation
│   ├── setup.md
│   ├── workflow-development.md
│   └── custom-nodes.md
└── examples/               # Example workflows and test data
    └── sample-data/
```

**Structure Decision**: Single project structure with workflow-first organization. The `/workflows/` directory is the primary artifact location. Custom nodes in `/nodes/` are optional and secondary. Scripts in `/scripts/` provide CLI tools for workflow management. Docker Compose manages local N8n instance. GitHub Actions in `.github/workflows/` handles CI/CD.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

**No violations detected.** All constitution principles are satisfied by the current design.
