# Workflow Development Guide

## Workflow-as-Code Workflow

### 1. Create Workflow in N8n UI

1. Open http://localhost:5678
2. Create a new workflow
3. Add and configure nodes
4. Test the workflow
5. Save with a descriptive name

### 2. Export to JSON

```bash
npm run workflow:export "My Workflow Name"
```

This saves the workflow to `workflows/my-workflow-name.json`

### 3. Edit as Code

Open the JSON file in your editor:

```bash
code workflows/my-workflow-name.json
```

Modify the workflow structure, node parameters, or connections.

### 4. Validate Changes

```bash
npm run workflow:validate workflows/my-workflow-name.json
```

### 5. Re-import to N8n

```bash
npm run workflow:import workflows/my-workflow-name.json --force
```

### 6. Test in N8n

Open http://localhost:5678 and execute the updated workflow.

### 7. Commit to Git

```bash
git add workflows/my-workflow-name.json
git commit -m "feat: update my workflow"
git push
```

The pre-commit hook will automatically validate your workflow.

## Workflow JSON Structure

```json
{
  "name": "My Workflow",
  "nodes": [
    {
      "parameters": {},
      "name": "Start",
      "type": "n8n-nodes-base.start",
      "typeVersion": 1,
      "position": [250, 300]
    }
  ],
  "connections": {},
  "active": false,
  "settings": {},
  "tags": []
}
```

## Best Practices

- Use descriptive workflow names
- Add tags for organization
- Test locally before committing
- Keep workflows focused and modular
- Document complex logic in comments

## Common Tasks

### Export All Workflows

```bash
npm run workflow:export --all
```

### Import Multiple Workflows

```bash
npm run workflow:import workflows/*.json
```

### Validate All Workflows

```bash
npm run workflow:validate
```

## Programmatic Generation

See [Workflow Generation Guide](./workflow-generation.md) for creating workflows with code.
