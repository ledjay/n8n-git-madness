#!/bin/bash

set -e

echo "🚀 Deploying to production..."
echo ""

# Check required environment variables
if [ -z "$N8N_API_KEY" ]; then
    echo "❌ N8N_API_KEY environment variable is required"
    exit 1
fi

if [ -z "$N8N_PROD_URL" ]; then
    echo "❌ N8N_PROD_URL environment variable is required"
    exit 1
fi

# Validate workflows
echo "✓ Validating workflows..."
bash scripts/workflow-validate.sh workflows/*.json

# Build custom nodes (if present)
if [ -d "nodes" ] && [ "$(ls -A nodes)" ]; then
    echo "✓ Building custom nodes..."
    pnpm run build
fi

# Deploy workflows
echo "✓ Deploying workflows..."
for workflow in workflows/*.json; do
    if [ -f "$workflow" ]; then
        echo "  Deploying $(basename $workflow)..."
        node scripts/lib/n8n-api.js deploy "$workflow"
    fi
done

# Deploy custom nodes (if present)
if [ -d "dist/nodes" ] && [ "$(ls -A dist/nodes)" ]; then
    echo "✓ Deploying custom nodes..."
    if [ -z "$SSH_HOST" ] || [ -z "$SSH_USER" ]; then
        echo "⚠️  SSH_HOST and SSH_USER required for node deployment"
    else
        rsync -avz dist/nodes/ "$SSH_USER@$SSH_HOST:/home/node/.n8n/custom/"
        echo "  Custom nodes deployed"
    fi
fi

echo ""
echo "✅ Deployment complete!"
