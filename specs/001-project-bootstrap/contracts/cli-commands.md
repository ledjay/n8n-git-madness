# CLI Commands Contract

**Feature**: Project Bootstrap  
**Date**: 2025-01-23  
**Type**: Command-Line Interface

## Overview

This document defines the CLI commands provided by the N8n Git Madness toolkit for workflow and custom node management.

---

## Command: `npm run setup`

**Purpose**: Initialize the local development environment

**Usage**:
```bash
npm run setup
```

**Behavior**:
1. Check for Docker and Docker Compose installation
2. Pull latest N8n Docker image
3. Create necessary directories (`/workflows/`, `/nodes/`, `/generators/`)
4. Copy example workflows to `/examples/`
5. Start local N8n instance via Docker Compose
6. Wait for N8n to be ready (health check on port 5678)
7. Display success message with N8n URL

**Exit Codes**:
- `0`: Success
- `1`: Docker not installed
- `2`: Docker Compose not installed
- `3`: N8n failed to start

**Output**:
```
✓ Docker detected
✓ Pulling N8n image...
✓ Creating directories...
✓ Starting N8n instance...
✓ N8n is ready at http://localhost:5678

Next steps:
  1. Open http://localhost:5678 in your browser
  2. Create or import a workflow
  3. Run 'npm run workflow:export' to save it
```

---

## Command: `npm run workflow:import <file>`

**Purpose**: Import a workflow JSON file into local N8n

**Usage**:
```bash
npm run workflow:import workflows/my-workflow.json
npm run workflow:import workflows/*.json  # Import all
```

**Arguments**:
- `<file>`: Path to workflow JSON file(s) (required)

**Options**:
- `--validate`: Validate JSON before import (default: true)
- `--force`: Overwrite existing workflow with same name
- `--dry-run`: Validate without importing

**Behavior**:
1. Validate workflow JSON structure
2. Check for custom node dependencies
3. POST workflow to N8n API (`/workflows`)
4. Verify import success
5. Display imported workflow ID and name

**Exit Codes**:
- `0`: Success
- `1`: File not found
- `2`: Invalid JSON
- `3`: Validation failed
- `4`: Import failed (N8n API error)
- `5`: Custom node dependencies missing

**Output**:
```
Importing workflow: workflows/my-workflow.json
✓ JSON validation passed
✓ Custom node check passed
✓ Imported successfully
  ID: abc123
  Name: My Workflow
  URL: http://localhost:5678/workflow/abc123
```

---

## Command: `npm run workflow:export [name|id]`

**Purpose**: Export a workflow from local N8n to JSON file

**Usage**:
```bash
npm run workflow:export "My Workflow"
npm run workflow:export abc123
npm run workflow:export --all  # Export all workflows
```

**Arguments**:
- `[name|id]`: Workflow name or ID (optional if `--all` used)

**Options**:
- `--all`: Export all workflows
- `--output <dir>`: Output directory (default: `workflows/`)
- `--format`: Format JSON with 2-space indentation (default: true)

**Behavior**:
1. Query N8n API for workflow(s)
2. Retrieve workflow JSON
3. Format JSON with proper indentation
4. Save to `/workflows/{workflow-name}.json`
5. Display saved file path

**Exit Codes**:
- `0`: Success
- `1`: Workflow not found
- `2`: N8n API error
- `3`: File write error

**Output**:
```
Exporting workflow: My Workflow
✓ Retrieved from N8n
✓ Formatted JSON
✓ Saved to workflows/my-workflow.json
```

---

## Command: `npm run workflow:validate [file]`

**Purpose**: Validate workflow JSON structure

**Usage**:
```bash
npm run workflow:validate workflows/my-workflow.json
npm run workflow:validate workflows/*.json  # Validate all
```

**Arguments**:
- `[file]`: Path to workflow JSON file(s) (optional, defaults to all in `/workflows/`)

**Options**:
- `--schema <file>`: Custom JSON schema file
- `--strict`: Enable strict validation (fail on warnings)

**Behavior**:
1. Load workflow JSON file(s)
2. Validate against N8n workflow schema
3. Check node type existence
4. Verify connection integrity
5. Check custom node dependencies
6. Display validation results

**Exit Codes**:
- `0`: All validations passed
- `1`: Validation errors found
- `2`: File not found or invalid JSON

**Output**:
```
Validating workflows/my-workflow.json
✓ JSON structure valid
✓ All node types exist
✓ Connections valid
✓ Custom node dependencies satisfied
✓ Validation passed
```

---

## Command: `npm run workflow:generate <generator> [args]`

**Purpose**: Generate workflow(s) using a generator script

**Usage**:
```bash
npm run workflow:generate create-monitoring-workflow --service api --interval 5m
npm run workflow:generate create-data-pipeline --source db --dest s3
```

**Arguments**:
- `<generator>`: Generator script name (required)
- `[args]`: Generator-specific arguments (varies)

**Options**:
- `--output <file>`: Output file path (default: auto-generated)
- `--validate`: Validate generated workflow (default: true)
- `--import`: Import generated workflow into N8n (default: false)

**Behavior**:
1. Load generator script from `/generators/`
2. Execute generator with provided arguments
3. Validate generated workflow JSON
4. Save to `/workflows/` directory
5. Optionally import into local N8n

**Exit Codes**:
- `0`: Success
- `1`: Generator not found
- `2`: Generator execution failed
- `3`: Generated workflow invalid
- `4`: Import failed (if `--import` used)

**Output**:
```
Running generator: create-monitoring-workflow
  Arguments: service=api, interval=5m
✓ Workflow generated
✓ Validation passed
✓ Saved to workflows/monitoring-api.json
✓ Imported to N8n (ID: xyz789)
```

---

## Command: `npm run node:create <name>`

**Purpose**: Scaffold a new custom N8n node

**Usage**:
```bash
npm run node:create CustomDataProcessor
```

**Arguments**:
- `<name>`: Node name in PascalCase (required)

**Options**:
- `--template <type>`: Node template type (default: 'basic')
- `--skip-justification`: Skip justification prompt (not recommended)

**Behavior**:
1. Prompt for justification (why custom node is needed)
2. Create `/nodes/{NodeName}/` directory
3. Generate `{NodeName}.node.ts` from template
4. Generate `{NodeName}.node.json` metadata
5. Create `README.md` with documentation template
6. Save justification to `/docs/custom-node-justification.md`

**Exit Codes**:
- `0`: Success
- `1`: Node already exists
- `2`: Invalid node name
- `3`: Justification required but not provided

**Output**:
```
Creating custom node: CustomDataProcessor

Why is this custom node needed?
> Existing HTTP node doesn't support custom authentication

✓ Justification saved
✓ Created /nodes/CustomDataProcessor/
  - CustomDataProcessor.node.ts
  - CustomDataProcessor.node.json
  - README.md
✓ Node scaffolded successfully

Next steps:
  1. Implement node logic in CustomDataProcessor.node.ts
  2. Update metadata in CustomDataProcessor.node.json
  3. Test node in a workflow
  4. Run 'npm run build' to compile
```

---

## Command: `npm run build`

**Purpose**: Build custom nodes (TypeScript compilation)

**Usage**:
```bash
npm run build
npm run build --watch  # Watch mode for development
```

**Options**:
- `--watch`: Watch for changes and rebuild automatically

**Behavior**:
1. Compile TypeScript files in `/nodes/`
2. Output compiled JavaScript to `/dist/nodes/`
3. Copy metadata files (`.node.json`)
4. Display compilation results

**Exit Codes**:
- `0`: Success
- `1`: TypeScript compilation errors

**Output**:
```
Building custom nodes...
✓ Compiled CustomDataProcessor.node.ts
✓ Copied CustomDataProcessor.node.json
✓ Build complete (2 nodes)
```

---

## Command: `npm run deploy`

**Purpose**: Deploy workflows and custom nodes to production

**Usage**:
```bash
npm run deploy
npm run deploy --dry-run  # Preview without deploying
```

**Options**:
- `--dry-run`: Preview deployment without executing
- `--env <environment>`: Target environment (default: 'production')
- `--workflows-only`: Deploy only workflows, skip custom nodes
- `--nodes-only`: Deploy only custom nodes, skip workflows

**Behavior**:
1. Validate all workflows
2. Build custom nodes (if present)
3. Connect to production N8n API
4. Deploy workflows via API
5. Deploy custom nodes via SSH/rsync (if present)
6. Verify deployment
7. Update GitHub commit status

**Exit Codes**:
- `0`: Success
- `1`: Validation failed
- `2`: Build failed
- `3`: Deployment failed
- `4`: Verification failed

**Output**:
```
Deploying to production...
✓ Validated 5 workflows
✓ Built 2 custom nodes
✓ Connected to production N8n
✓ Deployed workflows (5/5)
✓ Deployed custom nodes (2/2)
✓ Verification passed
✓ Deployment complete

Deployed workflows:
  - monitoring-api (ID: abc123)
  - data-pipeline (ID: def456)
  - alert-system (ID: ghi789)
  - backup-workflow (ID: jkl012)
  - cleanup-job (ID: mno345)

Deployed custom nodes:
  - CustomDataProcessor
  - CustomAuthHandler
```

---

## Command: `npm run validate:all`

**Purpose**: Run all validation checks (workflows, nodes, configuration)

**Usage**:
```bash
npm run validate:all
```

**Behavior**:
1. Validate all workflow JSON files
2. Validate custom node TypeScript compilation
3. Validate docker-compose.yml
4. Validate GitHub Actions configuration
5. Check N8n version parity
6. Display comprehensive validation report

**Exit Codes**:
- `0`: All validations passed
- `1`: One or more validations failed

**Output**:
```
Running validation checks...

Workflows:
  ✓ 5 workflows validated
  ✓ All JSON structures valid
  ✓ All node types exist
  ✓ All connections valid

Custom Nodes:
  ✓ 2 nodes validated
  ✓ TypeScript compilation successful
  ✓ All metadata files valid

Configuration:
  ✓ docker-compose.yml valid
  ✓ GitHub Actions config valid
  ✓ N8n version parity maintained

✓ All validation checks passed
```

---

## Command: `npm run dev:n8n`

**Purpose**: Start local N8n instance with hot-reload

**Usage**:
```bash
npm run dev:n8n
```

**Behavior**:
1. Start N8n via Docker Compose
2. Mount `/workflows/` and `/nodes/` directories
3. Enable hot-reload for custom nodes
4. Display N8n logs
5. Keep running until stopped (Ctrl+C)

**Exit Codes**:
- `0`: Stopped gracefully
- `1`: Failed to start

**Output**:
```
Starting local N8n instance...
✓ N8n started at http://localhost:5678
✓ Hot-reload enabled for custom nodes
✓ Watching for changes...

[N8n logs stream here]
```

---

## Environment Variables

All commands respect these environment variables:

| Variable | Description | Default |
|----------|-------------|---------|
| `N8N_HOST` | Local N8n host | `localhost` |
| `N8N_PORT` | Local N8n port | `5678` |
| `N8N_API_KEY` | Production N8n API key | (required for deploy) |
| `N8N_PROD_URL` | Production N8n URL | (required for deploy) |
| `SSH_HOST` | Production server SSH host | (required for node deploy) |
| `SSH_USER` | Production server SSH user | (required for node deploy) |

---

## Error Handling

All commands follow these error handling conventions:

1. **Validation Errors**: Display specific validation failure with line/field reference
2. **API Errors**: Display N8n API error message and status code
3. **File Errors**: Display file path and permission/existence issue
4. **Network Errors**: Display connection details and retry suggestion
5. **Build Errors**: Display TypeScript compilation errors with file and line number

**Example Error Output**:
```
✗ Validation failed: workflows/my-workflow.json
  Error: Invalid node type "n8n-nodes-base.nonexistent"
  Line: 15
  Node: "Data Processor"

Fix: Ensure all node types are valid N8n nodes or custom nodes exist in /nodes/
```

---

## Testing Commands

Commands can be tested using:

```bash
# Dry-run mode (no side effects)
npm run workflow:import workflows/test.json --dry-run
npm run deploy --dry-run

# Validation only
npm run workflow:validate workflows/test.json
npm run validate:all

# Verbose output
DEBUG=* npm run workflow:import workflows/test.json
```
