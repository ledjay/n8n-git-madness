# Quickstart Guide: N8n Git Madness

**Feature**: Project Bootstrap  
**Date**: 2025-01-23  
**Audience**: Developers

## Overview

This guide will help you set up the N8n Git Madness workflow-first development toolkit and create your first workflow in under 15 minutes.

---

## Prerequisites

Before you begin, ensure you have:

- ✅ **Node.js 18+** installed ([Download](https://nodejs.org/))
- ✅ **Docker** installed and running ([Download](https://www.docker.com/))
- ✅ **Docker Compose** installed (usually included with Docker Desktop)
- ✅ **Git** installed ([Download](https://git-scm.com/))
- ✅ **Code editor** (VS Code, Sublime, etc.)

**Verify installations**:
```bash
node --version    # Should show v18.0.0 or higher
docker --version  # Should show Docker version
docker-compose --version  # Should show docker-compose version
git --version     # Should show git version
```

---

## Step 1: Clone and Setup (5 minutes)

### 1.1 Clone the Repository

```bash
git clone https://github.com/yourusername/n8n-git-madness.git
cd n8n-git-madness
```

### 1.2 Install Dependencies

```bash
npm install
```

This installs:
- N8n CLI tools
- Validation libraries
- Git hooks (husky)
- Development scripts

### 1.3 Run Setup Script

```bash
npm run setup
```

This will:
- Pull the N8n Docker image
- Create necessary directories
- Start local N8n instance
- Run health checks

**Expected output**:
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

### 1.4 Verify N8n is Running

Open your browser and navigate to:
```
http://localhost:5678
```

You should see the N8n welcome screen.

---

## Step 2: Create Your First Workflow (5 minutes)

### Option A: Create in N8n UI (Recommended for Beginners)

1. **Open N8n UI**: http://localhost:5678
2. **Click "New Workflow"**
3. **Add nodes**:
   - Click the "+" button
   - Add a "Schedule Trigger" node (runs on a schedule)
   - Add an "HTTP Request" node (fetches data)
   - Add a "Set" node (processes data)
4. **Connect nodes**: Drag from one node's output to another's input
5. **Configure nodes**: Click each node and set parameters
6. **Test workflow**: Click "Execute Workflow" button
7. **Save workflow**: Click "Save" and name it "My First Workflow"

### Option B: Import Example Workflow

```bash
# Import the example workflow
npm run workflow:import examples/hello-world-workflow.json
```

Then open http://localhost:5678 and you'll see "Hello World Workflow" in your list.

---

## Step 3: Export Workflow to Git (2 minutes)

### 3.1 Export from N8n

```bash
npm run workflow:export "My First Workflow"
```

**Expected output**:
```
Exporting workflow: My First Workflow
✓ Retrieved from N8n
✓ Formatted JSON
✓ Saved to workflows/my-first-workflow.json
```

### 3.2 Verify the File

```bash
cat workflows/my-first-workflow.json
```

You should see a formatted JSON file with your workflow definition.

### 3.3 Commit to Git

```bash
git add workflows/my-first-workflow.json
git commit -m "feat: add my first workflow"
```

The pre-commit hook will automatically validate your workflow!

**Expected output**:
```
Validating workflows/my-first-workflow.json
✓ JSON structure valid
✓ All node types exist
✓ Connections valid
✓ Validation passed
[001-project-bootstrap abc1234] feat: add my first workflow
 1 file changed, 45 insertions(+)
```

---

## Step 4: Edit Workflow as Code (3 minutes)

### 4.1 Open Workflow in Editor

```bash
code workflows/my-first-workflow.json
```

### 4.2 Make a Simple Change

Find the workflow name and update it:

```json
{
  "name": "My First Workflow - Updated",
  "nodes": [
    ...
  ]
}
```

### 4.3 Re-import to N8n

```bash
npm run workflow:import workflows/my-first-workflow.json --force
```

**Expected output**:
```
Importing workflow: workflows/my-first-workflow.json
✓ JSON validation passed
✓ Updated existing workflow
  ID: abc123
  Name: My First Workflow - Updated
  URL: http://localhost:5678/workflow/abc123
```

### 4.4 Verify in N8n UI

Refresh http://localhost:5678 and you'll see the updated workflow name!

---

## Common Workflows

### List All Workflows

```bash
npm run workflow:export --all
```

### Validate All Workflows

```bash
npm run workflow:validate
```

### Import Multiple Workflows

```bash
npm run workflow:import workflows/*.json
```

### Generate a Workflow Programmatically

```bash
npm run workflow:generate create-monitoring-workflow --service api --interval 5m
```

---

## Next Steps

### Learn More

- **Workflow Development**: Read `docs/workflow-development.md`
- **Programmatic Generation**: Read `docs/workflow-generation.md`
- **Custom Nodes**: Read `docs/custom-nodes.md` (only if needed)
- **Deployment**: Read `docs/deployment.md`

### Create More Workflows

Try these examples:
1. **Data Pipeline**: Fetch data from API → Transform → Save to database
2. **Monitoring**: Check service health → Send alert if down
3. **Automation**: Trigger on schedule → Process files → Send report

### Set Up Deployment

1. Configure production N8n instance
2. Set up GitHub Actions secrets
3. Push to main branch to trigger deployment

---

## Troubleshooting

### N8n Won't Start

**Problem**: `npm run setup` fails with "N8n failed to start"

**Solution**:
```bash
# Check if port 5678 is already in use
lsof -i :5678

# Stop any existing N8n instances
docker-compose down

# Try setup again
npm run setup
```

### Workflow Import Fails

**Problem**: `npm run workflow:import` fails with validation error

**Solution**:
```bash
# Validate the workflow first
npm run workflow:validate workflows/my-workflow.json

# Check the error message and fix the JSON
# Common issues:
# - Invalid node type
# - Missing required fields
# - Invalid connections
```

### Pre-commit Hook Fails

**Problem**: Git commit is rejected by pre-commit hook

**Solution**:
```bash
# Run validation manually to see errors
npm run validate:all

# Fix the errors
# Then commit again
git commit -m "your message"

# Or bypass hook (not recommended)
git commit -m "your message" --no-verify
```

### Docker Issues

**Problem**: Docker commands fail

**Solution**:
```bash
# Ensure Docker is running
docker ps

# Restart Docker Desktop
# Then try setup again
npm run setup
```

---

## Quick Reference

### Essential Commands

| Command | Purpose |
|---------|---------|
| `npm run setup` | Initialize local environment |
| `npm run dev:n8n` | Start N8n instance |
| `npm run workflow:export <name>` | Export workflow to JSON |
| `npm run workflow:import <file>` | Import workflow from JSON |
| `npm run workflow:validate` | Validate all workflows |
| `npm run validate:all` | Run all validation checks |
| `npm run build` | Build custom nodes (if any) |
| `npm run deploy` | Deploy to production |

### File Locations

| Path | Contents |
|------|----------|
| `/workflows/` | Workflow JSON files (PRIMARY) |
| `/generators/` | Workflow generation scripts |
| `/nodes/` | Custom nodes (SECONDARY, optional) |
| `/examples/` | Example workflows |
| `/docs/` | Documentation |
| `docker-compose.yml` | Local N8n configuration |
| `.github/workflows/` | CI/CD pipeline |

### Important URLs

- **Local N8n**: http://localhost:5678
- **N8n Documentation**: https://docs.n8n.io
- **Project Repository**: https://github.com/yourusername/n8n-git-madness

---

## Success Criteria

You've successfully completed the quickstart if you can:

- ✅ Start local N8n instance
- ✅ Create a workflow in N8n UI
- ✅ Export workflow to JSON file
- ✅ Edit workflow JSON in code editor
- ✅ Import updated workflow back to N8n
- ✅ Commit workflow to Git with validation passing

**Congratulations!** You're now ready to develop workflows as code with N8n Git Madness.

---

## Getting Help

- **Documentation**: Check `/docs/` directory
- **Issues**: Open a GitHub issue
- **N8n Community**: https://community.n8n.io
- **Constitution**: Read `.specify/memory/constitution.md` for project principles

---

## What's Next?

### Beginner Path
1. Create 3-5 simple workflows using the UI
2. Export them all to Git
3. Practice editing workflows as JSON
4. Learn workflow validation

### Intermediate Path
1. Create a workflow generator script
2. Generate workflows programmatically
3. Set up GitHub Actions for deployment
4. Deploy to a staging environment

### Advanced Path
1. Create a custom node (only if needed)
2. Set up production deployment
3. Implement workflow monitoring
4. Create workflow templates for your team

Happy workflow coding! 🚀
