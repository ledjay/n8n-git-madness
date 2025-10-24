# Tasks: Project Bootstrap

**Input**: Design documents from `/specs/001-project-bootstrap/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Tests are NOT requested in the specification. Tasks focus on implementation only.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: Repository root structure
- Paths: `workflows/`, `generators/`, `nodes/`, `scripts/`, `.github/workflows/`, `docs/`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Create project directory structure (workflows/, generators/, nodes/, scripts/, docs/, examples/)
- [x] T002 Initialize package.json with Node.js 18+ and required dependencies (n8n, husky, ajv, typescript)
- [x] T003 [P] Create tsconfig.json for TypeScript configuration (custom nodes support)
- [x] T004 [P] Create .gitignore file (node_modules/, dist/, .env, .n8n/)
- [x] T005 [P] Create docker-compose.yml for local N8n instance with volume mounts
- [x] T006 [P] Create .n8nrc configuration file for N8n settings
- [x] T007 [P] Create README.md with project overview and quickstart link
- [x] T008 [P] Create docs/setup.md documentation
- [x] T009 [P] Create docs/workflow-development.md documentation
- [x] T010 [P] Create docs/custom-nodes.md documentation
- [x] T011 [P] Create examples/sample-data/ directory with test data
- [x] T012 [P] Create examples/hello-world-workflow.json example workflow

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T013 Create scripts/setup.sh - Environment initialization script
- [x] T014 [P] Create scripts/workflow-import.sh - Import workflow JSON to N8n
- [x] T015 [P] Create scripts/workflow-export.sh - Export workflow from N8n to JSON
- [x] T016 [P] Create scripts/workflow-validate.sh - Validate workflow JSON structure
- [x] T017 [P] Create scripts/deploy.sh - Deploy workflows and nodes to production
- [x] T018 Create package.json scripts section (setup, workflow:import, workflow:export, workflow:validate, deploy, dev:n8n, build)
- [x] T019 Implement N8n API client library in scripts/lib/n8n-api.js (list, get, create, update, delete workflows)
- [x] T020 [P] Create JSON schema for N8n workflow validation in scripts/schemas/workflow-schema.json
- [x] T021 [P] Implement workflow validator using ajv in scripts/lib/workflow-validator.js
- [x] T022 Install and configure Husky for Git hooks
- [x] T023 Create .husky/pre-commit hook that runs workflow validation
- [x] T024 [P] Create .github/workflows/deploy.yml GitHub Actions workflow skeleton

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Initialize Local Development Environment (Priority: P1) 🎯 MVP

**Goal**: Enable developers to set up complete local N8n environment for workflow development

**Independent Test**: Run setup script, verify N8n starts at localhost:5678, import test workflow successfully

### Implementation for User Story 1

- [x] T025 [P] [US1] Implement Docker health check in scripts/setup.sh (verify Docker and Docker Compose installed)
- [x] T026 [P] [US1] Implement N8n image pull logic in scripts/setup.sh
- [x] T027 [US1] Implement directory creation logic in scripts/setup.sh (workflows/, nodes/, generators/)
- [x] T028 [US1] Implement Docker Compose startup logic in scripts/setup.sh
- [x] T029 [US1] Implement N8n readiness check in scripts/setup.sh (poll localhost:5678/healthz)
- [x] T030 [US1] Add success message and next steps output in scripts/setup.sh
- [x] T031 [US1] Test setup script end-to-end (fresh clone → running N8n)
- [x] T032 [US1] Update docs/setup.md with setup script usage and troubleshooting
- [x] T033 [US1] Create npm run dev:n8n command that starts N8n with logs streaming

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - Manage Workflows as Code (Priority: P2)

**Goal**: Enable workflow import/export and JSON editing workflow

**Independent Test**: Create workflow JSON, import to N8n, modify JSON, re-import, verify changes

### Implementation for User Story 2

- [ ] T034 [P] [US2] Implement workflow import logic in scripts/workflow-import.sh (validate, check dependencies, POST to N8n API)
- [ ] T035 [P] [US2] Implement workflow export logic in scripts/workflow-export.sh (GET from N8n API, format JSON, save to workflows/)
- [ ] T036 [P] [US2] Implement workflow validation logic in scripts/workflow-validate.sh (JSON schema, node types, connections)
- [ ] T037 [US2] Add --force flag support to workflow-import.sh for overwriting existing workflows
- [ ] T038 [US2] Add --all flag support to workflow-export.sh for exporting all workflows
- [ ] T039 [US2] Add --dry-run flag support to workflow-import.sh for validation without import
- [ ] T040 [US2] Implement error handling and user-friendly error messages in all workflow scripts
- [ ] T041 [US2] Create npm run workflow:import command wrapper
- [ ] T042 [US2] Create npm run workflow:export command wrapper
- [ ] T043 [US2] Create npm run workflow:validate command wrapper
- [ ] T044 [US2] Test workflow import/export cycle (export → modify → import)
- [ ] T045 [US2] Update docs/workflow-development.md with workflow-as-code workflow

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - Generate Workflows Programmatically (Priority: P3)

**Goal**: Enable programmatic workflow generation with validation

**Independent Test**: Run generator script, verify valid JSON output, import to N8n, execute workflow

### Implementation for User Story 3

- [ ] T046 [P] [US3] Create workflow generator template in generators/templates/base-workflow.js
- [ ] T047 [P] [US3] Create example generator in generators/create-monitoring-workflow.js
- [ ] T048 [P] [US3] Create example generator in generators/create-data-pipeline.js
- [ ] T049 [US3] Implement workflow generation validation in scripts/lib/workflow-generator.js
- [ ] T050 [US3] Create npm run workflow:generate command wrapper
- [ ] T051 [US3] Add --validate flag to workflow:generate command (default: true)
- [ ] T052 [US3] Add --import flag to workflow:generate command for auto-import
- [ ] T053 [US3] Add --output flag to workflow:generate command for custom output path
- [ ] T054 [US3] Test generator with various parameters (verify different outputs)
- [ ] T055 [US3] Test generated workflow import and execution in N8n
- [ ] T056 [US3] Create docs/workflow-generation.md with generator documentation
- [ ] T057 [US3] Add generator examples to examples/ directory

**Checkpoint**: All workflow-focused user stories (1-3) should now be independently functional

---

## Phase 6: User Story 4 - Create Custom Nodes (Optional) (Priority: P4)

**Goal**: Enable custom node creation when existing nodes are insufficient

**Independent Test**: Document justification, scaffold node, test in workflow, verify in local and production

### Implementation for User Story 4

- [ ] T058 [P] [US4] Create custom node template in scripts/templates/CustomNode.node.ts
- [ ] T059 [P] [US4] Create custom node metadata template in scripts/templates/CustomNode.node.json
- [ ] T060 [P] [US4] Create custom node README template in scripts/templates/CustomNode.README.md
- [ ] T061 [US4] Implement node scaffolding script in scripts/node-create.sh
- [ ] T062 [US4] Add justification prompt to node-create.sh (why custom node is needed)
- [ ] T063 [US4] Implement justification documentation in scripts/node-create.sh (save to docs/custom-node-justification.md)
- [ ] T064 [US4] Create npm run node:create command wrapper
- [ ] T065 [US4] Implement TypeScript compilation in npm run build command
- [ ] T066 [US4] Add hot-reload support for custom nodes in docker-compose.yml (volume mount nodes/ directory)
- [ ] T067 [US4] Test custom node scaffolding (create, compile, load in N8n)
- [ ] T068 [US4] Test custom node hot-reload (modify, verify auto-reload)
- [ ] T069 [US4] Update docs/custom-nodes.md with node creation workflow

**Checkpoint**: Custom node capability should be fully functional (though optional)

---

## Phase 7: User Story 5 - Version Control and Git Workflow (Priority: P5)

**Goal**: Enable Git workflow with pre-commit validation

**Independent Test**: Commit workflows, verify validation runs, push to GitHub, verify commit format

### Implementation for User Story 5

- [ ] T070 [P] [US5] Implement pre-commit validation in .husky/pre-commit (validate workflows, check node justifications)
- [ ] T071 [P] [US5] Implement conventional commit message validation in .husky/commit-msg
- [ ] T072 [US5] Add workflow JSON formatting check to pre-commit hook
- [ ] T073 [US5] Add custom node metadata validation to pre-commit hook (if nodes present)
- [ ] T074 [US5] Test pre-commit hook with valid workflows (should pass)
- [ ] T075 [US5] Test pre-commit hook with invalid workflows (should fail with clear errors)
- [ ] T076 [US5] Test --no-verify bypass functionality
- [ ] T077 [US5] Create docs/git-workflow.md with commit guidelines

**Checkpoint**: Git workflow should enforce validation before commits

---

## Phase 8: User Story 6 - Automated Deployment to Production (Priority: P6)

**Goal**: Enable automated deployment via GitHub Actions

**Independent Test**: Push workflow change, verify GitHub Actions triggers, verify deployment to production, verify notification

### Implementation for User Story 6

- [ ] T078 [P] [US6] Implement workflow change detection in .github/workflows/deploy.yml (paths: workflows/**)
- [ ] T079 [P] [US6] Implement custom node change detection in .github/workflows/deploy.yml (paths: nodes/**)
- [ ] T080 [US6] Implement workflow validation step in .github/workflows/deploy.yml
- [ ] T081 [US6] Implement custom node build step in .github/workflows/deploy.yml (only if nodes present)
- [ ] T082 [US6] Implement workflow deployment step in .github/workflows/deploy.yml (use N8n API)
- [ ] T083 [US6] Implement custom node deployment step in .github/workflows/deploy.yml (SSH/rsync to production)
- [ ] T084 [US6] Implement deployment verification in .github/workflows/deploy.yml (health check)
- [ ] T085 [US6] Implement GitHub commit status updates in .github/workflows/deploy.yml (pending, success, failure)
- [ ] T086 [US6] Implement rollback logic in .github/workflows/deploy.yml (on deployment failure)
- [ ] T087 [US6] Add required secrets documentation in docs/deployment.md (N8N_API_KEY, SSH_PRIVATE_KEY, N8N_PROD_URL, SSH_HOST, SSH_USER)
- [ ] T088 [US6] Implement deployment script in scripts/deploy.sh (can be run locally or in CI)
- [ ] T089 [US6] Test deployment pipeline end-to-end (push → deploy → verify)
- [ ] T090 [US6] Test rollback functionality (simulate failure → verify rollback)
- [ ] T091 [US6] Create docs/deployment.md with deployment setup and troubleshooting

**Checkpoint**: All user stories should now be independently functional with automated deployment

---

## Phase 9: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T092 [P] Add comprehensive error messages to all scripts
- [ ] T093 [P] Add DEBUG environment variable support for verbose logging
- [ ] T094 [P] Create docs/troubleshooting.md with common issues and solutions
- [ ] T095 [P] Add workflow examples to examples/ directory (monitoring, data-pipeline, alerts)
- [ ] T096 [P] Create docs/architecture.md documenting system design
- [ ] T097 [P] Add npm run validate:all command that runs all validation checks
- [ ] T098 [P] Add version checking to setup.sh (verify N8n version parity)
- [ ] T099 [P] Create CONTRIBUTING.md with contribution guidelines
- [ ] T100 [P] Add LICENSE file
- [ ] T101 Update README.md with complete usage examples and links to all docs
- [ ] T102 Run full integration test (setup → create workflow → generate workflow → create node → commit → deploy)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3-8)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3 → P4 → P5 → P6)
- **Polish (Phase 9)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - No dependencies on other stories (but builds on US1 environment)
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - No dependencies on other stories (but uses US2 import/export)
- **User Story 4 (P4)**: Can start after Foundational (Phase 2) - No dependencies on other stories (optional)
- **User Story 5 (P5)**: Can start after Foundational (Phase 2) - Works with all previous stories
- **User Story 6 (P6)**: Can start after Foundational (Phase 2) - Deploys artifacts from all previous stories

### Within Each User Story

- Scripts and libraries before commands that use them
- Validation before import/export
- Core implementation before flags/options
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- Once Foundational phase completes, all user stories can start in parallel (if team capacity allows)
- Within each story, tasks marked [P] can run in parallel
- Different user stories can be worked on in parallel by different team members

---

## Parallel Example: User Story 2

```bash
# Launch parallel tasks for User Story 2:
Task T034: "Implement workflow import logic in scripts/workflow-import.sh"
Task T035: "Implement workflow export logic in scripts/workflow-export.sh"
Task T036: "Implement workflow validation logic in scripts/workflow-validate.sh"

# These can all be developed simultaneously as they work on different files
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready

**MVP Deliverable**: Developers can set up local N8n environment and start developing workflows

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo (Workflow-as-code!)
4. Add User Story 3 → Test independently → Deploy/Demo (Programmatic generation!)
5. Add User Story 4 → Test independently → Deploy/Demo (Custom nodes - optional)
6. Add User Story 5 → Test independently → Deploy/Demo (Git workflow!)
7. Add User Story 6 → Test independently → Deploy/Demo (Full automation!)
8. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1 (Environment setup)
   - Developer B: User Story 2 (Workflow import/export)
   - Developer C: User Story 3 (Programmatic generation)
3. Stories complete and integrate independently

---

## Task Summary

**Total Tasks**: 102

**By Phase**:
- Phase 1 (Setup): 12 tasks
- Phase 2 (Foundational): 12 tasks
- Phase 3 (US1): 9 tasks
- Phase 4 (US2): 12 tasks
- Phase 5 (US3): 12 tasks
- Phase 6 (US4): 12 tasks
- Phase 7 (US5): 8 tasks
- Phase 8 (US6): 14 tasks
- Phase 9 (Polish): 11 tasks

**Parallel Opportunities**: 45 tasks marked [P] can run in parallel within their phase

**MVP Scope** (Recommended): Phase 1 + Phase 2 + Phase 3 (User Story 1) = 33 tasks

**Full Feature**: All 102 tasks

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
- Tests are NOT included as they were not requested in the specification
