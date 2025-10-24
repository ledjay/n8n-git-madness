# N8n Git Madness

A workflow-first N8n development toolkit that enables developers to create, edit, test, and deploy N8n workflows as code with a Git-driven GitOps workflow.

## Overview

N8n Git Madness provides a streamlined development experience for N8n workflows:

- **Workflow-as-Code**: Edit workflows as JSON files in your code editor
- **Programmatic Generation**: Generate workflows dynamically using code
- **Local Development**: Test workflows on your local machine with immediate feedback
- **Git Integration**: Version control as the single source of truth for workflows
- **Automated Deployment**: Push to GitHub triggers automatic deployment to production N8n
- **Custom Nodes (Optional)**: Build custom nodes only when existing N8n nodes are insufficient

## Architecture

```
┌─────────────────┐      ┌─────────────┐      ┌──────────────────┐
│ Local Dev Env   │─────▶│   GitHub    │─────▶│ Production N8n   │
│ - N8n Instance  │ push │ - Repository│ auto │ - Live Instance  │
│ - Workflow JSON │      │ - CI/CD     │ deploy│ - Workflows      │
│ - Code Editor   │      │ - Actions   │      │ - Custom Nodes   │
└─────────────────┘      └─────────────┘      └──────────────────┘
```

## Core Principles

This project follows strict principles defined in `.specify/memory/constitution.md`:

1. **Workflow-First Development**: Workflows are the PRIMARY focus; custom nodes are SECONDARY
2. **Git-Driven Workflow-as-Code**: Workflow JSON files are the primary artifact in version control
3. **Test-Before-Push**: All workflows must be tested locally before pushing (NON-NEGOTIABLE)
4. **Automated Deployment**: GitHub push triggers automated deployment to production
5. **Environment Parity**: Local and production environments must match
6. **Programmatic Workflow Generation**: Workflows can be generated dynamically using code

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Docker (for local N8n instance)
- Git
- GitHub account with repository access

### Local Setup

```bash
# Clone the repository
git clone https://github.com/yourusername/n8n-git-madness.git
cd n8n-git-madness

# Install dependencies
pnpm install

# Start local N8n instance
pnpm run dev:n8n

# In another terminal, start node development with hot-reload
pnpm run dev:nodes
```

### Creating and Editing Workflows

```bash
# Create a workflow JSON file manually
cat > workflows/my-workflow.json << 'EOF'
{
  "name": "My Workflow",
  "nodes": [...],
  "connections": {...}
}
EOF

# OR export from N8n UI
npm run workflow:export my-workflow

# Edit workflow in your code editor
code workflows/my-workflow.json

# Import and test in local N8n
npm run workflow:import workflows/my-workflow.json

# Test execution at http://localhost:5678

# Commit and push
git add workflows/my-workflow.json
git commit -m "feat: add my-workflow for data processing"
git push origin main
```

### Generating Workflows Programmatically

```bash
# Create a workflow generator script
cat > generators/create-monitoring-workflow.js << 'EOF'
const workflow = {
  name: "Monitoring Workflow",
  nodes: [
    // Generate nodes programmatically
  ],
  connections: {}
};
console.log(JSON.stringify(workflow, null, 2));
EOF

# Generate and save workflow
node generators/create-monitoring-workflow.js > workflows/monitoring.json

# Test and deploy as usual
npm run workflow:import workflows/monitoring.json
```

### Creating Custom Nodes (Optional)

Only when existing N8n nodes are insufficient:

```bash
# Document why custom node is needed
echo "Need custom node because..." > docs/custom-node-justification.md

# Scaffold a new node
npm run create-node MyCustomNode

# Edit the node in nodes/MyCustomNode/MyCustomNode.node.ts
# Test within workflow context in local N8n

# Commit node alongside workflow that uses it
git add nodes/MyCustomNode workflows/workflow-using-custom-node.json
git commit -m "feat: add MyCustomNode for workflow X"
git push origin main
```

## Project Structure

```
n8n-git-madness/
├── workflows/          # N8n workflow JSON files (PRIMARY)
├── generators/         # Scripts to generate workflows programmatically
├── nodes/              # Custom N8n nodes (OPTIONAL, only if needed)
├── lib/                # Shared utilities
├── docs/               # Documentation
├── examples/           # Sample workflows and test data
├── .specify/           # Project constitution and templates
│   ├── memory/
│   │   └── constitution.md
│   └── templates/
└── package.json
```

## Development Workflow

1. **Local Setup**: Initialize local N8n instance
2. **Workflow Creation**: Create workflow JSON manually, via UI export, or programmatically
3. **Local Testing**: Import and test workflow in local N8n
4. **Iteration**: Edit workflow JSON, re-test in local N8n
5. **Version Control**: Commit workflow JSON with descriptive message
6. **Push to GitHub**: Trigger automated deployment
7. **Production Validation**: Verify workflow executes in live N8n

## Quality Gates

Before pushing to GitHub, verify:

- ✅ Workflow JSON is valid and well-formatted
- ✅ Workflow imports successfully into local N8n
- ✅ Workflow executes without errors in local N8n
- ✅ All workflow nodes and connections are correct
- ✅ Workflow metadata (name, description, tags) is accurate
- ✅ Custom nodes (if any) build without errors and are justified

## Deployment

Deployment is fully automated via GitHub Actions:

- **Trigger**: Push to `main` branch
- **Process**: Build → Package → Deploy → Validate
- **Rollback**: Automatic on deployment failure
- **Notifications**: Status sent via configured channels

## Contributing

1. Follow the constitution principles in `.specify/memory/constitution.md`
2. Test all changes locally before pushing
3. Use conventional commit messages
4. Ensure environment parity between local and production

## License

[Your License Here]

## Support

For issues or questions, please open a GitHub issue or contact the maintainers.
