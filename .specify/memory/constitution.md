<!--
Sync Impact Report:
- Version: 1.0.0 → 1.1.0
- Modified principles:
  - Principle I: "Local-First Development" → Expanded to prioritize workflows over nodes
  - Principle II: "Git-Driven Workflow" → Updated to emphasize workflow JSON as primary artifact
  - Principle III: "Test-Before-Push" → Updated to focus on workflow testing
  - Principle IV: "Automated Deployment Pipeline" → Updated to prioritize workflow deployment
- Added sections: Workflow-as-Code principle (new Principle VI)
- Removed sections: None
- Templates requiring updates:
  ✅ plan-template.md (Constitution Check section aligns with workflow-first principles)
  ✅ spec-template.md (Requirements emphasize workflow development)
  ✅ tasks-template.md (Task categorization reflects workflow-first approach)
- Follow-up TODOs: None
-->

# N8n Git Madness Constitution

## Core Principles

### I. Workflow-First Development (PRIMARY FOCUS)

N8n workflow development is the PRIMARY focus of this project. Custom nodes are SECONDARY and created only when required by workflows. All workflow development MUST occur on the developer's local machine before any remote operations. Developers MUST be able to:
- Create and edit workflows as JSON files in their code editor
- Generate workflows programmatically using code
- Test workflows in a local N8n instance with immediate feedback
- Debug workflow executions with full logs and error traces
- Validate workflow functionality independently before version control
- Build custom nodes ONLY when existing N8n nodes are insufficient

**Rationale**: Workflows are the core business logic and automation. Treating workflows as code enables version control, code review, programmatic generation, and GitOps practices. Custom nodes are implementation details that support workflows.

### II. Git-Driven Workflow-as-Code

Version control is the single source of truth for all workflow definitions and optional custom node code. All changes MUST:
- Store workflows as JSON files in version control (primary artifact)
- Be committed to Git with descriptive messages following conventional commit format
- Include workflow metadata (name, description, tags) in version control
- Be pushed to GitHub as the canonical remote repository
- Trigger automated processes only after successful push
- Optionally include custom node code when workflows require custom functionality

**Rationale**: Git provides audit trails, rollback capability, collaboration support, and serves as the trigger point for deployment automation. Workflow JSON files are the primary deliverable.

### III. Test-Before-Push (NON-NEGOTIABLE)

Every workflow MUST be tested locally and pass validation before pushing to GitHub. Testing requirements:
- Workflow executes successfully in local N8n instance
- All workflow nodes and connections validated
- Error handling verified for edge cases
- Manual smoke test completed for primary use case
- Test results documented in commit message or PR description
- Custom nodes (if any) tested within workflow context

**Rationale**: Production N8n environments are critical infrastructure. Untested workflows introduce risk of automation failures, data loss, and service disruption.

### IV. Automated Deployment Pipeline

GitHub push events MUST trigger automated deployment to production N8n environment. The pipeline MUST:
- Detect changes to workflow JSON files automatically (primary)
- Detect changes to custom node files (secondary, if present)
- Deploy workflows to live N8n instance with zero-downtime strategy
- Build and package custom nodes only when present
- Validate deployment success and rollback on failure
- Notify developers of deployment status

**Rationale**: Automation eliminates manual deployment errors, reduces time-to-production, and ensures consistency between local development and production environments.

### V. Environment Parity

Local development environment MUST mirror production N8n configuration. Requirements:
- Same N8n version between local and production
- Identical workflow node availability (built-in and custom)
- Matching environment variables and secrets management approach
- Consistent data formats and API contracts
- Production-like test data available locally

**Rationale**: Environment drift causes "works on my machine" failures. Parity ensures predictable deployments and reduces production incidents.

### VI. Programmatic Workflow Generation

Workflows MAY be generated programmatically using code rather than manually created in the N8n UI. Code-generated workflows MUST:
- Produce valid N8n workflow JSON format
- Be version-controlled alongside manually created workflows
- Be testable in local N8n instance before deployment
- Include clear documentation of generation logic
- Follow the same quality gates as manually created workflows

**Rationale**: Programmatic generation enables dynamic workflow creation, templating, bulk operations, and advanced automation patterns that are impractical in the UI.

## Development Workflow

### Workflow Development Lifecycle

1. **Local Setup**: Initialize local N8n instance with development toolkit
2. **Workflow Creation**: Create workflow JSON manually, via UI export, or programmatically
3. **Local Testing**: Import and run workflow in local N8n, validate functionality
4. **Iteration**: Edit workflow JSON in code editor, re-test in local N8n
5. **Version Control**: Commit workflow JSON with descriptive message
6. **Push to GitHub**: Trigger automated deployment pipeline
7. **Production Validation**: Verify workflow appears and executes in live N8n

### Custom Node Development Lifecycle (Optional)

Only when workflows require functionality not available in existing N8n nodes:
1. **Identify Need**: Document why existing nodes are insufficient
2. **Node Creation**: Scaffold new node using N8n CLI/SDK
3. **Local Testing**: Test node within workflow context in local N8n
4. **Version Control**: Commit node code alongside workflow that uses it
5. **Push to GitHub**: Deploy node and workflow together

### Code Organization

- Workflow JSON files in `/workflows/` directory with clear naming conventions
- Custom node source code in `/nodes/` directory (only if needed)
- Workflow generation scripts in `/generators/` or `/scripts/`
- Shared utilities and helpers in `/lib/` or `/utils/`
- Configuration files (package.json, tsconfig.json) at repository root
- Documentation in `/docs/` with setup and usage guides
- Test fixtures and sample data in `/examples/`

### Quality Gates

Before pushing to GitHub, developers MUST verify:
- [ ] Workflow JSON is valid and well-formatted
- [ ] Workflow imports successfully into local N8n
- [ ] Workflow executes without errors in local N8n
- [ ] All workflow nodes and connections are correct
- [ ] Error messages are clear and actionable
- [ ] Workflow metadata (name, description, tags) is accurate
- [ ] Custom nodes (if any) build without errors and load in N8n

## Deployment Pipeline

### Trigger Conditions

Deployment initiates on:
- Push to `main` or `master` branch
- Push to designated deployment branch (e.g., `production`)
- Manual trigger via GitHub Actions workflow dispatch

### Deployment Steps

1. **Detect Changes**: Identify modified workflow JSON files (primary) and custom node files (secondary)
2. **Validate**: Verify workflow JSON structure and node dependencies
3. **Build**: Compile custom node TypeScript and bundle dependencies (only if custom nodes present)
4. **Package**: Prepare workflow JSON files and optional node artifacts for deployment
5. **Deploy**: Import workflows into production N8n instance via API or file system; copy custom nodes if present
6. **Validate**: Health check to confirm workflow and node availability
7. **Notify**: Send deployment status to developer via GitHub commit status

### Rollback Strategy

If deployment fails or production issues detected:
- Automated rollback to previous working version
- Preserve logs and error details for debugging
- Block subsequent deployments until issue resolved
- Notify team of rollback event

## Governance

### Constitution Authority

This constitution supersedes all other development practices and guidelines. When conflicts arise between this document and other processes, the constitution takes precedence.

### Amendment Process

Constitution changes require:
1. Proposal with clear rationale and impact assessment
2. Review by project maintainers or team leads
3. Update to version number following semantic versioning
4. Propagation of changes to dependent templates and documentation
5. Communication to all developers

### Compliance Verification

All pull requests and code reviews MUST verify:
- Local workflow testing completed before push
- Workflow JSON is valid and well-formatted
- Git commit messages follow conventions
- Deployment pipeline configuration is valid
- Documentation updated for new workflows or breaking changes
- Custom nodes (if any) are justified and documented

### Versioning Policy

Constitution follows semantic versioning (MAJOR.MINOR.PATCH):
- **MAJOR**: Breaking changes to principles or workflow (e.g., removing Test-Before-Push requirement)
- **MINOR**: New principles added or significant expansions (e.g., adding security scanning requirement)
- **PATCH**: Clarifications, wording improvements, typo fixes

**Version**: 1.1.0 | **Ratified**: 2025-01-23 | **Last Amended**: 2025-01-23
