#!/bin/bash

set -e

WORKFLOW_NAME="$1"
EXPORT_ALL=false
OUTPUT_DIR="workflows"

# Parse flags
for arg in "$@"; do
    case $arg in
        --all) EXPORT_ALL=true ;;
        --output=*) OUTPUT_DIR="${arg#*=}" ;;
    esac
done

if [ "$EXPORT_ALL" = false ] && [ -z "$WORKFLOW_NAME" ]; then
    echo "Usage: npm run workflow:export <name|id> [--all] [--output=dir]"
    exit 1
fi

mkdir -p "$OUTPUT_DIR"

if [ "$EXPORT_ALL" = true ]; then
    echo "Exporting all workflows..."
    node scripts/lib/n8n-api.js export-all "$OUTPUT_DIR"
else
    echo "Exporting workflow: $WORKFLOW_NAME"
    node scripts/lib/n8n-api.js export "$WORKFLOW_NAME" "$OUTPUT_DIR"
fi

echo "✓ Export complete"
