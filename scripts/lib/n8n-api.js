#!/usr/bin/env node

const axios = require("axios");
const fs = require("fs");
const path = require("path");

// Load .env file if it exists
const envPath = path.join(process.cwd(), ".env");
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, "utf8");
  envContent.split("\n").forEach((line) => {
    const [key, ...valueParts] = line.split("=");
    if (key && valueParts.length > 0) {
      const value = valueParts.join("=").trim();
      if (!process.env[key.trim()]) {
        process.env[key.trim()] = value;
      }
    }
  });
}

const N8N_HOST = process.env.N8N_HOST || "localhost";
const N8N_PORT = process.env.N8N_PORT || "5678";
const N8N_API_KEY = process.env.N8N_API_KEY || "";
const N8N_PROD_URL = process.env.N8N_PROD_URL || "";

const isProduction = N8N_PROD_URL !== "";
const baseURL = isProduction ? N8N_PROD_URL : `http://${N8N_HOST}:${N8N_PORT}`;

// For local development, N8n API is accessible without auth when N8N_BASIC_AUTH_ACTIVE=false
const api = axios.create({
  baseURL: `${baseURL}/api/v1`,
  headers: N8N_API_KEY ? { "X-N8N-API-KEY": N8N_API_KEY } : {},
  validateStatus: (status) => status < 500, // Don't throw on 4xx errors, handle them gracefully
});

class N8nApiClient {
  async listWorkflows() {
    try {
      const response = await api.get("/workflows");
      if (response.status === 401) {
        console.error("❌ N8n API requires authentication.");
        console.error("");
        console.error("Setup steps:");
        console.error("  1. Open http://localhost:5678 in your browser");
        console.error("  2. Complete the setup wizard (create owner account)");
        console.error("  3. Go to Settings → API → Create API Key");
        console.error("  4. Copy the API key");
        console.error(
          '  5. Create .env file: echo "N8N_API_KEY=your-key" > .env'
        );
        console.error("  6. Try the import again");
        console.error("");
        throw new Error("Authentication required");
      }
      if (response.status >= 400) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      return response.data.data;
    } catch (error) {
      if (error.code === "ECONNREFUSED") {
        console.error("Error: Cannot connect to N8n. Is it running?");
        console.error("Start N8n with: pnpm run dev:n8n");
      } else {
        console.error("Error listing workflows:", error.message);
      }
      throw error;
    }
  }

  async getWorkflow(id) {
    try {
      const response = await api.get(`/workflows/${id}`);
      // N8n API returns workflow directly in response.data, not response.data.data
      return response.data;
    } catch (error) {
      console.error(`Error getting workflow ${id}:`, error.message);
      throw error;
    }
  }

  async createWorkflow(workflow) {
    try {
      const response = await api.post('/workflows', workflow);
      
      if (response.status >= 400) {
        console.error('Error creating workflow:', response.data);
        throw new Error(`HTTP ${response.status}: ${JSON.stringify(response.data)}`);
      }
      return response.data.data;
    } catch (error) {
      console.error('Error creating workflow:', error.response?.data || error.message);
      throw error;
    }
  }

  async updateWorkflow(id, workflow) {
    try {
      // N8n uses PUT for updates, not PATCH
      const response = await api.put(`/workflows/${id}`, workflow);
      if (response.status >= 400) {
        console.error('Error updating workflow:', response.data);
        throw new Error(`HTTP ${response.status}: ${JSON.stringify(response.data)}`);
      }
      // N8n API returns workflow directly in response.data
      return response.data;
    } catch (error) {
      console.error(`Error updating workflow ${id}:`, error.response?.data || error.message);
      throw error;
    }
  }

  async deleteWorkflow(id) {
    try {
      await api.delete(`/workflows/${id}`);
    } catch (error) {
      console.error(`Error deleting workflow ${id}:`, error.message);
      throw error;
    }
  }

  async importWorkflow(filePath, force = false) {
    const workflowData = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    
    // Remove fields that N8n API doesn't accept when creating/updating workflows
    // Note: 'active' and 'tags' are read-only and managed separately
    const cleanWorkflowData = {
      name: workflowData.name,
      nodes: workflowData.nodes,
      connections: workflowData.connections,
      settings: workflowData.settings || {},
      staticData: workflowData.staticData || null,
    };
    
    const workflows = await this.listWorkflows();
    const existing = workflows.find(w => w.name === workflowData.name);

    if (existing && !force) {
      throw new Error(`Workflow "${workflowData.name}" already exists. Use --force to overwrite.`);
    }

    let result;
    if (existing) {
      result = await this.updateWorkflow(existing.id, cleanWorkflowData);
    } else {
      result = await this.createWorkflow(cleanWorkflowData);
    }
    
    // Handle activation separately if needed
    if (workflowData.active && result.id) {
      await api.post(`/workflows/${result.id}/activate`);
    }
    
    return result;
  }

  async exportWorkflow(nameOrId, outputDir) {
    const workflows = await this.listWorkflows();
    
    if (!workflows || workflows.length === 0) {
      throw new Error('No workflows found in N8n. Create a workflow first.');
    }
    
    console.log(`Found ${workflows.length} workflow(s)`);
    
    let workflow = workflows.find(
      (w) => w.id === nameOrId || w.name === nameOrId
    );

    if (!workflow) {
      console.error('Available workflows:');
      workflows.forEach(w => {
        console.error(`  - "${w?.name || 'UNNAMED'}" (ID: ${w?.id || 'NO_ID'})`);
        console.error(`    Full object:`, JSON.stringify(w, null, 2));
      });
      throw new Error(`Workflow "${nameOrId}" not found`);
    }

    const fullWorkflow = await this.getWorkflow(workflow.id);
    const fileName =
      fullWorkflow.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".json";
    const filePath = path.join(outputDir, fileName);

    fs.writeFileSync(filePath, JSON.stringify(fullWorkflow, null, 2));
    console.log(`✓ Saved to ${filePath}`);
  }

  async exportAllWorkflows(outputDir) {
    const workflows = await this.listWorkflows();
    for (const workflow of workflows) {
      await this.exportWorkflow(workflow.id, outputDir);
    }
  }
}

// CLI interface
async function main() {
  const client = new N8nApiClient();
  const command = process.argv[2];
  const args = process.argv.slice(3);

  try {
    switch (command) {
      case "import":
        const [filePath, force] = args;
        await client.importWorkflow(filePath, force === "true");
        break;

      case "export":
        const [nameOrId, outputDir] = args;
        await client.exportWorkflow(nameOrId, outputDir || "workflows");
        break;

      case "export-all":
        await client.exportAllWorkflows(args[0] || "workflows");
        break;

      case "deploy":
        await client.importWorkflow(args[0], true);
        break;

      default:
        console.log("Usage: node n8n-api.js <command> [args]");
        console.log("Commands:");
        console.log("  import <file> [force]");
        console.log("  export <name|id> [outputDir]");
        console.log("  export-all [outputDir]");
        console.log("  deploy <file>");
        process.exit(1);
    }
  } catch (error) {
    console.error("Error:", error.message);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}

module.exports = N8nApiClient;
