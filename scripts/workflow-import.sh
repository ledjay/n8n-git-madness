#!/bin/bash

set -e

WORKFLOW_FILE="$1"
FORCE=false
DRY_RUN=false

# Parse flags
for arg in "$@"; do
    case $arg in
        --force) FORCE=true ;;
        --dry-run) DRY_RUN=true ;;
    esac
done

if [ -z "$WORKFLOW_FILE" ]; then
    echo "Usage: npm run workflow:import <file> [--force] [--dry-run]"
    exit 1
fi

if [ ! -f "$WORKFLOW_FILE" ]; then
    echo "❌ File not found: $WORKFLOW_FILE"
    exit 1
fi

echo "Importing workflow: $WORKFLOW_FILE"

# Validate JSON
echo "✓ Validating JSON structure..."
if ! node scripts/lib/workflow-validator.js "$WORKFLOW_FILE"; then
    echo "❌ Validation failed"
    exit 2
fi

if [ "$DRY_RUN" = true ]; then
    echo "✓ Dry-run: Validation passed (not importing)"
    exit 0
fi

# Import via API
echo "✓ Importing to N8n..."
WORKFLOW_NAME=$(node -e "console.log(JSON.parse(require('fs').readFileSync('$WORKFLOW_FILE')).name)")

# Use N8n API client
node scripts/lib/n8n-api.js import "$WORKFLOW_FILE" "$FORCE"

echo "✓ Imported successfully"
echo "  Name: $WORKFLOW_NAME"
echo "  URL: http://localhost:5678/workflows"
