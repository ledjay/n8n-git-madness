# Custom Nodes Guide

## When to Create Custom Nodes

Custom nodes are **SECONDARY** and should only be created when:
- Existing N8n nodes cannot fulfill the requirement
- The functionality is reusable across multiple workflows
- The complexity justifies a dedicated node

**Always document justification before creating a custom node.**

## Creating a Custom Node

### 1. Document Justification

```bash
npm run node:create MyCustomNode
```

You'll be prompted to explain why the custom node is needed.

### 2. Implement the Node

Edit the generated files:

```
nodes/MyCustomNode/
├── MyCustomNode.node.ts      # Node implementation
├── MyCustomNode.node.json    # Node metadata
└── README.md                  # Documentation
```

### 3. Build the Node

```bash
npm run build
```

### 4. Test in Workflow

1. Restart N8n (or wait for hot-reload)
2. Create a workflow using your custom node
3. Test execution
4. Verify error handling

### 5. Commit with Workflow

```bash
git add nodes/MyCustomNode/ workflows/workflow-using-custom-node.json
git commit -m "feat: add MyCustomNode for workflow X"
```

## Node Structure

### TypeScript Implementation

```typescript
import { INodeType, INodeTypeDescription } from 'n8n-workflow';

export class MyCustomNode implements INodeType {
  description: INodeTypeDescription = {
    displayName: 'My Custom Node',
    name: 'myCustomNode',
    group: ['transform'],
    version: 1,
    description: 'Does something custom',
    defaults: {
      name: 'My Custom Node',
    },
    inputs: ['main'],
    outputs: ['main'],
    properties: [
      // Node parameters
    ],
  };

  async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
    // Implementation
  }
}
```

### Metadata File

```json
{
  "node": "MyCustomNode",
  "nodeVersion": "1.0.0",
  "codex": {
    "categories": ["Data Transformation"],
    "subcategories": {
      "Data Transformation": ["Custom"]
    }
  }
}
```

## Hot Reload

Custom nodes support hot-reload in development:

1. Modify the node TypeScript file
2. Run `npm run build:watch` in another terminal
3. Changes are automatically picked up by N8n

## Testing

Test custom nodes within workflow context:

1. Create a test workflow
2. Add your custom node
3. Provide test inputs
4. Verify outputs
5. Test error cases

## Deployment

Custom nodes are deployed alongside workflows:

```bash
npm run deploy
```

This will:
1. Build the custom node
2. Copy to production N8n custom nodes directory
3. Restart N8n (if needed)

## Best Practices

- Keep nodes focused on a single responsibility
- Provide clear parameter descriptions
- Handle errors gracefully
- Include examples in README
- Test thoroughly before deployment
- Version your nodes properly

## Troubleshooting

### Node Not Appearing

- Check build succeeded: `npm run build`
- Verify files in `dist/nodes/`
- Restart N8n: `docker-compose restart`

### Node Execution Fails

- Check N8n logs: `docker-compose logs n8n`
- Verify input data format
- Test with minimal example

### Hot Reload Not Working

- Ensure volume mount in docker-compose.yml
- Check file permissions
- Restart N8n container
