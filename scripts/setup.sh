#!/bin/bash

set -e

echo "🚀 N8n Git Madness - Setup"
echo "=========================="
echo ""

# Check pnpm
echo "✓ Checking pnpm installation..."
if ! command -v pnpm &> /dev/null; then
    echo "❌ pnpm is not installed. Installing pnpm..."
    npm install -g pnpm
fi

# Check Docker
echo "✓ Checking Docker installation..."
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker Desktop."
    exit 1
fi

# Check Docker Compose
echo "✓ Checking Docker Compose installation..."
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose."
    exit 2
fi

# Check if Docker is running
echo "✓ Checking if Docker is running..."
if ! docker info &> /dev/null; then
    echo "❌ Docker is not running. Please start Docker Desktop."
    exit 3
fi

# Pull N8n image
echo "✓ Pulling N8n Docker image..."
docker pull n8nio/n8n:latest

# Create directories
echo "✓ Creating directories..."
mkdir -p workflows generators nodes scripts/lib scripts/schemas docs examples/sample-data .github/workflows .husky

# Start N8n
echo "✓ Starting N8n instance..."
docker-compose up -d

# Wait for N8n to be ready
echo "✓ Waiting for N8n to be ready..."
MAX_ATTEMPTS=30
ATTEMPT=0
while [ $ATTEMPT -lt $MAX_ATTEMPTS ]; do
    if curl -s http://localhost:5678/healthz > /dev/null 2>&1; then
        echo "✓ N8n is ready!"
        break
    fi
    ATTEMPT=$((ATTEMPT + 1))
    echo "  Waiting... ($ATTEMPT/$MAX_ATTEMPTS)"
    sleep 2
done

if [ $ATTEMPT -eq $MAX_ATTEMPTS ]; then
    echo "❌ N8n failed to start within expected time"
    echo "   Check logs with: docker-compose logs n8n"
    exit 4
fi

echo ""
echo "✅ Setup complete!"
echo ""
echo "N8n is ready at http://localhost:5678"
echo ""
echo "Next steps:"
echo "  1. Open http://localhost:5678 in your browser"
echo "  2. Create or import a workflow"
echo "  3. Run 'npm run workflow:export' to save it"
echo ""
