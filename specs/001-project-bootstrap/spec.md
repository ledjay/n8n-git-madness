# Feature Specification: Project Bootstrap

**Feature Branch**: `001-project-bootstrap`  
**Created**: 2025-01-23  
**Status**: Draft  
**Input**: User description: "let's build the project bootstrap"
**Constitution**: Workflow-first development (v1.1.0) - workflows are PRIMARY, custom nodes are SECONDARY

## Clarifications

### Session 2025-01-23

- Q: How is the production N8n instance hosted and accessed? → A: Self-hosted N8n on cloud VM/container
- Q: Which notification channel(s) should be supported for deployment status? → A: GitHub commit status/comments
- Q: What port should the local N8n instance use by default? → A: 5678
- Q: How should local testing be enforced before Git push? → A: Git pre-commit hook with validation
- Q: How should custom nodes be deployed to the production N8n instance? → A: Copy node files to N8n custom nodes directory
- Q: Should developers be able to edit workflows as code? → A: Yes, workflows should be editable as JSON files in version control

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Initialize Local Development Environment (Priority: P1)

A developer clones the repository and needs to set up a complete local N8n development environment with all necessary dependencies, configuration files, and a running local N8n instance ready for workflow development and testing.

**Why this priority**: This is the foundation for all development work. Without a working local environment, no workflow development or testing can occur. This is the absolute minimum viable product.

**Independent Test**: Can be fully tested by running the setup commands and verifying that a local N8n instance starts successfully and is accessible at localhost:5678 with the ability to import and execute workflows.

**Acceptance Scenarios**:

1. **Given** a fresh repository clone, **When** developer runs the setup script, **Then** all dependencies are installed, configuration files are created, and the local N8n instance starts without errors
2. **Given** the local environment is set up, **When** developer accesses the N8n UI at localhost:5678, **Then** they can see the N8n interface and access node development tools
3. **Given** the local N8n instance is running, **When** developer imports a test workflow, **Then** the workflow appears in the N8n workflows list and can be executed

---

### User Story 2 - Manage Workflows as Code (Priority: P2)

A developer wants to create and edit N8n workflows as JSON files in their code editor, version control them in Git, and sync them with the local and production N8n instances.

**Why this priority**: Workflows are the PRIMARY focus. This enables the core workflow-as-code development pattern that is central to the project's purpose.

**Independent Test**: Can be tested by creating a workflow JSON file, importing it into N8n, modifying it in a text editor, and verifying the changes sync back to N8n.

**Acceptance Scenarios**:

1. **Given** a local N8n instance, **When** developer creates a workflow JSON file in the repository, **Then** the workflow can be imported into N8n and appears in the workflows list
2. **Given** an existing workflow in N8n, **When** developer exports it as JSON, **Then** the JSON file is saved to the repository with proper formatting
3. **Given** a workflow JSON file is modified, **When** developer syncs changes, **Then** the workflow is updated in N8n with the new configuration
4. **Given** workflows are in version control, **When** developer pushes to GitHub, **Then** workflows are deployed to production N8n

---

### User Story 3 - Generate Workflows Programmatically (Priority: P3)

A developer wants to generate N8n workflows programmatically using code, enabling dynamic workflow creation, templating, and bulk operations that are impractical in the UI.

**Why this priority**: Programmatic generation enables advanced automation patterns, dynamic workflow creation based on data, and workflow templating for reusable patterns.

**Independent Test**: Can be tested by running a workflow generation script, verifying the output is valid N8n JSON, importing it into N8n, and executing the generated workflow.

**Acceptance Scenarios**:

1. **Given** a workflow generation script, **When** developer runs the script, **Then** a valid N8n workflow JSON file is created
2. **Given** a generated workflow JSON file, **When** developer imports it into N8n, **Then** the workflow appears and is executable
3. **Given** a workflow generator with parameters, **When** developer provides different inputs, **Then** different valid workflows are generated
4. **Given** generated workflows are in version control, **When** developer pushes to GitHub, **Then** generated workflows are deployed like manually created ones

---

### User Story 4 - Create Custom Nodes (Optional) (Priority: P4)

A developer identifies that existing N8n nodes are insufficient for a workflow requirement and needs to create a custom node, test it within the workflow context, and deploy it alongside the workflow.

**Why this priority**: Custom nodes are SECONDARY and created only when needed. This story has lower priority because most workflows can be built with existing N8n nodes.

**Independent Test**: Can be tested by documenting the need for a custom node, scaffolding it, testing it within a workflow, and verifying it works in both local and production environments.

**Acceptance Scenarios**:

1. **Given** a workflow requirement, **When** developer documents why existing nodes are insufficient, **Then** the justification is clear and approved
2. **Given** approval for a custom node, **When** developer runs the node creation command, **Then** a new node scaffold is generated with proper structure
3. **Given** a custom node exists, **When** developer tests it within a workflow, **Then** the node executes successfully and integrates with the workflow
4. **Given** a custom node is ready, **When** developer commits it alongside the workflow, **Then** both are deployed together to production

---

### User Story 5 - Version Control and Git Workflow (Priority: P5)

A developer completes local testing of workflows (and optional custom nodes) and wants to commit the changes to Git with proper metadata, push to GitHub, and trigger the automated deployment pipeline.

**Why this priority**: This connects local development to the deployment pipeline. While critical for production deployment, it depends on having working workflows from P1-P3.

**Independent Test**: Can be tested by committing workflows (and optional nodes), pushing to GitHub, and verifying the commit includes all necessary metadata and follows conventional commit format.

**Acceptance Scenarios**:

1. **Given** tested workflows, **When** developer commits the changes, **Then** the pre-commit hook validates the workflows, and the commit includes workflow JSON, metadata, and follows conventional commit format
2. **Given** changes are committed, **When** developer pushes to GitHub, **Then** the push succeeds and includes all workflow files and optional node files
3. **Given** a push to GitHub occurs, **When** the deployment pipeline is triggered, **Then** the developer receives confirmation that deployment has started

---

### User Story 6 - Automated Deployment to Production (Priority: P6)

After pushing workflow changes (and optional node changes) to GitHub, the system automatically detects changes, deploys workflows to the production N8n instance, builds and deploys optional custom nodes, and notifies the developer of deployment status.

**Why this priority**: This completes the end-to-end workflow-first deployment pipeline but is dependent on all previous stories. Can be implemented last as manual deployment is possible as a workaround.

**Independent Test**: Can be tested by pushing a workflow change and verifying it appears in the production N8n instance without manual intervention.

**Acceptance Scenarios**:

1. **Given** a push to the main branch, **When** GitHub receives the push, **Then** the deployment pipeline automatically starts and commit status is updated to "pending"
2. **Given** the pipeline is running, **When** validation completes, **Then** workflows are validated and optional custom nodes are built
3. **Given** artifacts are ready, **When** deployment executes, **Then** workflows are imported into production N8n and optional node files are copied to the custom nodes directory
4. **Given** deployment completes, **When** the developer checks the commit on GitHub, **Then** they see a success or failure status with relevant details in commit status and comments
5. **Given** deployment fails, **When** rollback is triggered, **Then** the previous working version is restored automatically

---

### Edge Cases

- What happens when a developer has an outdated N8n version locally compared to production?
- How does the system handle conflicting node names or versions?
- What happens when the local N8n instance fails to start due to port 5678 being already in use?
- How does the system handle incomplete or corrupted node metadata?
- What happens when the deployment pipeline fails mid-deployment?
- How does the system handle multiple developers pushing nodes simultaneously?
- What happens when a node has dependencies that aren't available in production?
- How does the system handle workflow JSON files with invalid structure or missing required fields?
- What happens when a workflow references nodes that don't exist in the target environment?
- How does the system handle conflicts when the same workflow is modified in N8n UI and as JSON file simultaneously?

## Requirements *(mandatory)*

### Functional Requirements

**Workflow Requirements (PRIMARY):**

- **FR-001**: System MUST provide a setup script that installs all required dependencies for local N8n workflow development
- **FR-002**: System MUST create a local N8n instance that runs on the developer's machine for workflow testing
- **FR-003**: System MUST support importing N8n workflows from JSON files stored in version control
- **FR-004**: System MUST support exporting N8n workflows to JSON files with proper formatting
- **FR-005**: System MUST provide commands to sync workflow changes between JSON files and N8n instances
- **FR-006**: System MUST store workflows in a dedicated `/workflows/` directory structure in version control
- **FR-007**: System MUST validate workflow JSON structure before allowing Git commit via pre-commit hook (bypassable with --no-verify)
- **FR-008**: System MUST detect changes to workflow JSON files automatically on GitHub push (primary detection)
- **FR-009**: System MUST deploy workflow JSON files to self-hosted production N8n instance (cloud VM/container) via import API
- **FR-010**: System MUST support programmatic workflow generation with validation of output JSON format
- **FR-011**: System MUST provide workflow generation script templates and examples
- **FR-012**: System MUST display clear error messages for workflow execution failures with full logs

**Custom Node Requirements (SECONDARY, optional):**

- **FR-013**: System MUST provide a command to scaffold new custom nodes with proper structure (only when needed)
- **FR-014**: System MUST support hot-reload of custom nodes during development without restarting N8n
- **FR-015**: System MUST include custom node metadata (name, version, description, inputs, outputs) in version control
- **FR-016**: System MUST detect changes to custom node files automatically on GitHub push (secondary detection)
- **FR-017**: System MUST build and package custom nodes without manual intervention (only when custom nodes present)
- **FR-018**: System MUST deploy custom nodes to production N8n instance by copying files to custom nodes directory (only when present)
- **FR-019**: System MUST require justification documentation before creating custom nodes

**General Requirements:**

- **FR-020**: System MUST enforce conventional commit message format for version control
- **FR-021**: System MUST validate deployment success and rollback on failure
- **FR-022**: System MUST notify developers of deployment status via GitHub commit status and comments
- **FR-023**: System MUST maintain environment parity between local and production N8n versions
- **FR-024**: System MUST provide documentation for setup, workflow development, and deployment workflows

### Key Entities

- **Workflow** (PRIMARY): N8n workflow definition stored as JSON file containing nodes, connections, settings, and credentials references
- **Workflow Generator**: Script or code that programmatically creates valid N8n workflow JSON files
- **Development Environment**: Local setup including N8n instance, workflow JSON files, optional SDK for custom nodes, dependencies, configuration files, and development tools
- **Deployment Pipeline**: Automated workflow triggered by Git push that validates workflows, imports them to production N8n, and optionally builds/deploys custom nodes
- **Configuration**: Environment-specific settings including N8n version, API endpoints, secrets, and deployment targets
- **Custom Node** (SECONDARY, optional): A developer-created N8n node with code, metadata (name, version, description), input/output parameters, and execution logic - created only when existing N8n nodes are insufficient

## Success Criteria *(mandatory)*

### Measurable Outcomes

**Workflow Success Criteria (PRIMARY):**

- **SC-001**: Developer can complete initial environment setup in under 10 minutes from repository clone to running local N8n instance
- **SC-002**: Developer can export a workflow from N8n to JSON in under 10 seconds
- **SC-003**: Developer can import a workflow JSON file into N8n in under 10 seconds
- **SC-004**: Workflow JSON changes are reflected in N8n within 10 seconds of import
- **SC-005**: 100% of workflows in production are version-controlled as JSON files
- **SC-006**: Programmatically generated workflows are valid and importable 100% of the time
- **SC-007**: Automated deployment from GitHub push to production availability completes in under 5 minutes
- **SC-008**: Deployment success rate is above 95% for workflows that pass local testing
- **SC-009**: Developer receives deployment status notification within 30 seconds of completion

**Custom Node Success Criteria (SECONDARY, optional):**

- **SC-010**: Developer can create a new custom node scaffold in under 30 seconds using provided commands (only when needed)
- **SC-011**: Custom node code changes are reflected in local N8n within 5 seconds (hot-reload)
- **SC-012**: 100% of committed custom nodes include justification documentation

**General Success Criteria:**

- **SC-013**: Failed deployments automatically rollback within 60 seconds
- **SC-014**: Local and production N8n versions match 100% of the time
- **SC-015**: Zero manual deployment steps required after Git push
