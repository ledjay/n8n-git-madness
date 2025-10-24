#!/bin/bash

set -e

FILES="$@"

if [ -z "$FILES" ]; then
    FILES="workflows/*.json"
fi

echo "Validating workflows..."

FAILED=0
for file in $FILES; do
    if [ -f "$file" ]; then
        echo "Validating $file"
        if node scripts/lib/workflow-validator.js "$file"; then
            echo "  ✓ Valid"
        else
            echo "  ❌ Invalid"
            FAILED=$((FAILED + 1))
        fi
    fi
done

if [ $FAILED -gt 0 ]; then
    echo ""
    echo "❌ $FAILED workflow(s) failed validation"
    exit 1
fi

echo ""
echo "✅ All workflows validated successfully"
