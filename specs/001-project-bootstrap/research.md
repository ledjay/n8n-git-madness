# Research: Project Bootstrap

**Feature**: Project Bootstrap  
**Date**: 2025-01-23  
**Phase**: 0 - Research & Technology Selection

## Overview

This document consolidates research findings for implementing a workflow-first N8n development toolkit with Git-driven GitOps practices.

## Research Areas

### 1. N8n Workflow Import/Export Mechanisms

**Decision**: Use N8n CLI and API for workflow management

**Rationale**:
- N8n provides native CLI tools (`n8n export:workflow`, `n8n import:workflow`)
- REST API endpoints available for programmatic import/export (`/workflows`, `/workflows/:id`)
- Workflow JSON format is well-documented and stable
- Supports both file-based and API-based operations

**Alternatives Considered**:
- **Direct database manipulation**: Rejected due to complexity, version compatibility issues, and risk of data corruption
- **Manual UI export only**: Rejected as it doesn't support automation and CI/CD workflows
- **Third-party tools**: Rejected due to lack of official support and maintenance concerns

**Implementation Approach**:
- Use N8n CLI for local development (simple, well-supported)
- Use N8n API for production deployment (programmatic, supports automation)
- Wrap CLI/API calls in custom scripts for consistent interface

---

### 2. Local N8n Instance Setup

**Decision**: Docker Compose with volume mounts for custom nodes

**Rationale**:
- Docker Compose provides consistent environment across platforms (macOS/Linux/Windows)
- Volume mounts enable hot-reload of custom nodes without container rebuild
- Easy to version control (docker-compose.yml)
- Matches production deployment pattern (containerized N8n)

**Alternatives Considered**:
- **npm global install**: Rejected due to platform inconsistencies and difficult version management
- **Plain Docker without Compose**: Rejected due to complexity of managing multiple containers and networking
- **Native installation**: Rejected due to dependency conflicts and platform-specific issues

**Implementation Approach**:
```yaml
version: '3.8'
services:
  n8n:
    image: n8nio/n8n:latest
    ports:
      - "5678:5678"
    volumes:
      - ./workflows:/home/node/.n8n/workflows  # Workflow JSON files
      - ./nodes:/home/node/.n8n/custom         # Custom nodes (optional)
    environment:
      - N8N_BASIC_AUTH_ACTIVE=false
      - N8N_PORT=5678
```

---

### 3. Workflow JSON Validation

**Decision**: JSON Schema validation with custom N8n workflow schema

**Rationale**:
- JSON Schema provides standard validation format
- Can validate structure before import (fail fast)
- Integrates with pre-commit hooks
- N8n workflow format has predictable structure

**Alternatives Considered**:
- **No validation (import-only)**: Rejected as it delays error detection until import
- **Custom validation logic**: Rejected due to maintenance burden and schema drift risk
- **N8n's internal validator only**: Rejected as it requires N8n instance running

**Implementation Approach**:
- Define JSON Schema for N8n workflow format
- Use `ajv` (Another JSON Schema Validator) for validation
- Run validation in pre-commit hook before allowing commit
- Provide clear error messages for validation failures

---

### 4. Programmatic Workflow Generation

**Decision**: Node.js/TypeScript libraries for workflow JSON construction

**Rationale**:
- Type-safe workflow construction with TypeScript interfaces
- Reusable templates and helper functions
- Easy to version control and test
- Matches N8n's technology stack

**Alternatives Considered**:
- **Python scripts**: Rejected due to additional runtime dependency
- **YAML-to-JSON conversion**: Rejected as YAML doesn't provide type safety
- **Visual workflow builders**: Rejected as they defeat the purpose of code-based generation

**Implementation Approach**:
```typescript
interface N8nWorkflow {
  name: string;
  nodes: N8nNode[];
  connections: N8nConnections;
  settings?: WorkflowSettings;
}

function createWorkflow(config: WorkflowConfig): N8nWorkflow {
  // Generate workflow JSON programmatically
}
```

---

### 5. Pre-Commit Validation Strategy

**Decision**: Husky + custom validation scripts

**Rationale**:
- Husky is industry-standard for Git hooks in Node.js projects
- Easy to configure and maintain
- Supports bypassing with `--no-verify` flag (as per constitution)
- Cross-platform compatibility

**Alternatives Considered**:
- **Native Git hooks**: Rejected due to lack of cross-platform support and difficult setup
- **CI-only validation**: Rejected as it delays feedback (post-commit)
- **IDE plugins**: Rejected as they're not enforceable across team

**Implementation Approach**:
```bash
# .husky/pre-commit
#!/bin/sh
npm run validate:workflows
npm run validate:nodes  # Only if custom nodes present
```

---

### 6. GitHub Actions Deployment Pipeline

**Decision**: GitHub Actions with workflow dispatch and push triggers

**Rationale**:
- Native GitHub integration (no external CI service needed)
- Free for public repositories, affordable for private
- Supports matrix builds, caching, and secrets management
- Can trigger on push, PR, or manual dispatch

**Alternatives Considered**:
- **Jenkins**: Rejected due to self-hosting complexity
- **GitLab CI**: Rejected as project uses GitHub
- **CircleCI/Travis**: Rejected due to additional service dependency and cost

**Implementation Approach**:
```yaml
name: Deploy Workflows
on:
  push:
    branches: [main]
    paths:
      - 'workflows/**'
      - 'nodes/**'
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Validate workflows
        run: npm run validate:workflows
      - name: Deploy to production
        run: npm run deploy:production
        env:
          N8N_API_KEY: ${{ secrets.N8N_API_KEY }}
```

---

### 7. Production Deployment Mechanism

**Decision**: N8n API for workflow import + SSH/rsync for custom nodes

**Rationale**:
- N8n API provides clean interface for workflow import
- SSH/rsync is standard for file deployment to VMs
- Supports zero-downtime deployment (import doesn't restart N8n)
- Custom nodes require N8n restart (acceptable as they're rare)

**Alternatives Considered**:
- **Docker image rebuild**: Rejected as it's slow and requires orchestration
- **FTP/SFTP**: Rejected due to security concerns and complexity
- **Configuration management tools (Ansible/Chef)**: Rejected as overkill for simple file copy

**Implementation Approach**:
1. Validate workflow JSON locally
2. POST workflow JSON to N8n API (`/workflows`)
3. If custom nodes present: rsync to `/home/node/.n8n/custom/` and restart N8n
4. Verify deployment via API health check
5. Update GitHub commit status

---

### 8. Workflow-Node Dependency Management

**Decision**: Explicit dependency declaration in workflow metadata

**Rationale**:
- Workflows can declare required custom nodes
- Deployment pipeline can verify node availability before import
- Prevents runtime failures due to missing nodes

**Alternatives Considered**:
- **Automatic detection**: Rejected as it's error-prone (node names can be ambiguous)
- **No dependency tracking**: Rejected as it leads to deployment failures
- **Package manager approach**: Rejected as N8n doesn't support npm-style node dependencies

**Implementation Approach**:
```json
{
  "name": "My Workflow",
  "meta": {
    "customNodes": ["CustomNode1", "CustomNode2"]
  },
  "nodes": [...]
}
```

---

## Technology Stack Summary

| Component | Technology | Version | Rationale |
|-----------|-----------|---------|-----------|
| Runtime | Node.js | 18+ | N8n compatibility |
| Language | TypeScript | 5.x | Type safety for custom nodes |
| Local N8n | Docker Compose | Latest | Consistent environment |
| N8n Version | n8nio/n8n | Latest stable | Production parity |
| Validation | ajv (JSON Schema) | Latest | Standard validation |
| Git Hooks | Husky | Latest | Cross-platform hooks |
| CI/CD | GitHub Actions | N/A | Native integration |
| Deployment | N8n API + SSH | N/A | Clean interface |

---

## Open Questions & Risks

### Resolved
- ✅ How to handle workflow credentials? → Use N8n's credential system, don't store in Git
- ✅ How to test workflows locally? → Manual execution in local N8n instance
- ✅ How to handle N8n version upgrades? → Document version in docker-compose.yml, test before production upgrade

### Remaining
- ⚠️ How to handle workflow execution history? → Out of scope for bootstrap, managed by N8n
- ⚠️ How to handle workflow scheduling? → Out of scope for bootstrap, managed by N8n
- ⚠️ How to handle secrets in CI/CD? → Use GitHub Secrets for N8N_API_KEY and SSH keys

---

## Next Steps (Phase 1)

1. Create data model for workflow and custom node entities
2. Define API contracts for workflow import/export scripts
3. Create quickstart guide for developers
4. Document deployment pipeline configuration
