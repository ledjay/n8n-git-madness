# Setup Guide

## Prerequisites

- **Node.js 18+** - [Download](https://nodejs.org/)
- **pnpm** - Will be auto-installed if missing
- **Docker** - [Docker Desktop](https://www.docker.com/) or [Colima](https://github.com/abiosoft/colima)
- **Git** - [Download](https://git-scm.com/)

## Quick Setup (5 minutes)

```bash
# 1. Clone the repository
git clone https://github.com/yourusername/n8n-git-madness.git
cd n8n-git-madness

# 2. Install dependencies
pnpm install

# 3. Start Docker (if using Colima)
colima start

# 4. Run setup script
pnpm run setup
```

### What the Setup Script Does

The `pnpm run setup` command will:

1. ✓ Check pnpm installation (auto-install if missing)
2. ✓ Check Docker and Docker Compose installation
3. ✓ Verify Docker is running
4. ✓ Pull latest N8n Docker image
5. ✓ Create project directories (workflows/, nodes/, generators/, etc.)
6. ✓ Start N8n container with Docker Compose
7. ✓ Wait for N8n to be ready (polls http://localhost:5678/healthz)
8. ✓ Display success message with next steps

**Expected output:**
```
🚀 N8n Git Madness - Setup
==========================

✓ Checking pnpm installation...
✓ Checking Docker installation...
✓ Checking Docker Compose installation...
✓ Checking if Docker is running...
✓ Pulling N8n Docker image...
✓ Creating directories...
✓ Starting N8n instance...
✓ Waiting for N8n to be ready...
✓ N8n is ready!

✅ Setup complete!

N8n is ready at http://localhost:5678
```

## Verify Installation

After setup completes:

```bash
# Check N8n is running
curl http://localhost:5678/healthz

# Open N8n in browser
open http://localhost:5678
```

### First-Time Setup: Create API Key

N8n requires an API key for API access. Set it up once:

1. **Open N8n**: http://localhost:5678
2. **Complete the setup wizard** (create owner account)
3. **Go to Settings** → **API** → **Create API Key**
4. **Copy the API key**
5. **Create `.env` file**:

```bash
# Create .env file
cat > .env << 'EOF'
N8N_API_KEY=your-api-key-here
EOF

# Replace 'your-api-key-here' with your actual API key
```

6. **Test the import**:

```bash
# Now import should work
pnpm run workflow:import examples/hello-world-workflow.json
```

## Manual Setup

If the automated setup fails, you can set up manually:

```bash
# Create directories
mkdir -p workflows generators nodes scripts

# Start N8n
docker-compose up -d

# Wait for N8n to be ready
curl http://localhost:5678/healthz
```

## Development Mode

Start N8n with live logs:

```bash
# Start N8n and stream logs
pnpm run dev:n8n

# Stop with Ctrl+C
```

Restart N8n after changes:

```bash
# Stop N8n
docker-compose down

# Start again
docker-compose up -d

# Or restart
docker-compose restart
```

## Troubleshooting

### Docker Not Running

**Error:** `❌ Docker is not running. Please start Docker Desktop.`

**Solution:**
```bash
# If using Docker Desktop
# Start Docker Desktop application

# If using Colima (macOS)
colima start

# Verify Docker is running
docker info
```

### Port 5678 Already in Use

**Error:** Port conflict when starting N8n

**Solution:**
```bash
# Find what's using the port
lsof -i :5678

# Stop existing N8n
docker-compose down

# Or kill the process
kill -9 <PID>

# Change port in docker-compose.yml if needed
```

### N8n Takes Too Long to Start

**Error:** `❌ N8n failed to start within expected time`

**Solution:**
```bash
# Check N8n logs
docker-compose logs n8n

# Common issues:
# - Insufficient Docker resources (increase in Docker settings)
# - Port conflict
# - Network issues

# Try restarting
docker-compose down
docker-compose up -d
```

### Permission Issues

**Error:** Permission denied when creating directories

**Solution:**
```bash
# Fix permissions on directories
chmod -R 755 workflows nodes generators scripts

# Or run with sudo (not recommended)
sudo pnpm run setup
```

### pnpm Not Found

**Error:** `pnpm: command not found`

**Solution:**
```bash
# Install pnpm globally
npm install -g pnpm

# Or use npx
npx pnpm install
npx pnpm run setup
```

### Docker Compose Not Found

**Error:** `docker-compose: command not found`

**Solution:**
```bash
# Install Docker Compose
# macOS (Homebrew)
brew install docker-compose

# Or use Docker Compose V2 (built into Docker)
# Replace 'docker-compose' with 'docker compose' in scripts
```

### Image Pull Fails

**Error:** Failed to pull n8nio/n8n:latest

**Solution:**
```bash
# Check internet connection
ping docker.io

# Try pulling manually
docker pull n8nio/n8n:latest

# Use specific version if latest fails
# Edit docker-compose.yml: n8nio/n8n:1.0.0
```

## Next Steps

See [Quickstart Guide](../specs/001-project-bootstrap/quickstart.md) for workflow development.
