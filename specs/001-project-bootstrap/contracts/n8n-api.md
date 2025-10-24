# N8n API Contract

**Feature**: Project Bootstrap  
**Date**: 2025-01-23  
**Type**: REST API Integration

## Overview

This document defines the N8n REST API endpoints used by the deployment toolkit for workflow import/export and management.

**Base URL**: 
- Local: `http://localhost:5678/api/v1`
- Production: `https://{N8N_PROD_URL}/api/v1`

**Authentication**: 
- API Key in header: `X-N8N-API-KEY: {API_KEY}`
- Or Basic Auth for local development

---

## Endpoint: GET /workflows

**Purpose**: List all workflows

**Request**:
```http
GET /api/v1/workflows HTTP/1.1
Host: localhost:5678
X-N8N-API-KEY: {API_KEY}
```

**Response** (200 OK):
```json
{
  "data": [
    {
      "id": "1",
      "name": "My Workflow",
      "active": false,
      "createdAt": "2025-01-23T10:00:00.000Z",
      "updatedAt": "2025-01-23T12:00:00.000Z",
      "tags": []
    }
  ]
}
```

**Error Responses**:
- `401 Unauthorized`: Invalid or missing API key
- `500 Internal Server Error`: N8n server error

---

## Endpoint: GET /workflows/:id

**Purpose**: Get a specific workflow by ID

**Request**:
```http
GET /api/v1/workflows/1 HTTP/1.1
Host: localhost:5678
X-N8N-API-KEY: {API_KEY}
```

**Response** (200 OK):
```json
{
  "data": {
    "id": "1",
    "name": "My Workflow",
    "active": false,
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
    "settings": {},
    "staticData": null,
    "tags": [],
    "createdAt": "2025-01-23T10:00:00.000Z",
    "updatedAt": "2025-01-23T12:00:00.000Z"
  }
}
```

**Error Responses**:
- `401 Unauthorized`: Invalid or missing API key
- `404 Not Found`: Workflow ID does not exist
- `500 Internal Server Error`: N8n server error

---

## Endpoint: POST /workflows

**Purpose**: Create a new workflow

**Request**:
```http
POST /api/v1/workflows HTTP/1.1
Host: localhost:5678
X-N8N-API-KEY: {API_KEY}
Content-Type: application/json

{
  "name": "New Workflow",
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
  "tags": ["imported"]
}
```

**Response** (201 Created):
```json
{
  "data": {
    "id": "2",
    "name": "New Workflow",
    "active": false,
    "nodes": [...],
    "connections": {},
    "settings": {},
    "staticData": null,
    "tags": ["imported"],
    "createdAt": "2025-01-23T14:00:00.000Z",
    "updatedAt": "2025-01-23T14:00:00.000Z"
  }
}
```

**Error Responses**:
- `400 Bad Request`: Invalid workflow structure
- `401 Unauthorized`: Invalid or missing API key
- `409 Conflict`: Workflow with same name already exists
- `500 Internal Server Error`: N8n server error

**Validation Rules**:
- `name` is required and must be unique
- `nodes` array must contain at least one node
- All node types must be valid
- All connections must reference existing nodes

---

## Endpoint: PATCH /workflows/:id

**Purpose**: Update an existing workflow

**Request**:
```http
PATCH /api/v1/workflows/1 HTTP/1.1
Host: localhost:5678
X-N8N-API-KEY: {API_KEY}
Content-Type: application/json

{
  "name": "Updated Workflow Name",
  "active": true,
  "nodes": [...],
  "connections": {...}
}
```

**Response** (200 OK):
```json
{
  "data": {
    "id": "1",
    "name": "Updated Workflow Name",
    "active": true,
    "nodes": [...],
    "connections": {...},
    "updatedAt": "2025-01-23T15:00:00.000Z"
  }
}
```

**Error Responses**:
- `400 Bad Request`: Invalid workflow structure
- `401 Unauthorized`: Invalid or missing API key
- `404 Not Found`: Workflow ID does not exist
- `409 Conflict`: Workflow name conflicts with another workflow
- `500 Internal Server Error`: N8n server error

---

## Endpoint: DELETE /workflows/:id

**Purpose**: Delete a workflow

**Request**:
```http
DELETE /api/v1/workflows/1 HTTP/1.1
Host: localhost:5678
X-N8N-API-KEY: {API_KEY}
```

**Response** (200 OK):
```json
{
  "data": {
    "id": "1"
  }
}
```

**Error Responses**:
- `401 Unauthorized`: Invalid or missing API key
- `404 Not Found`: Workflow ID does not exist
- `500 Internal Server Error`: N8n server error

---

## Endpoint: POST /workflows/:id/activate

**Purpose**: Activate a workflow

**Request**:
```http
POST /api/v1/workflows/1/activate HTTP/1.1
Host: localhost:5678
X-N8N-API-KEY: {API_KEY}
```

**Response** (200 OK):
```json
{
  "data": {
    "id": "1",
    "active": true
  }
}
```

**Error Responses**:
- `401 Unauthorized`: Invalid or missing API key
- `404 Not Found`: Workflow ID does not exist
- `500 Internal Server Error`: N8n server error

---

## Endpoint: POST /workflows/:id/deactivate

**Purpose**: Deactivate a workflow

**Request**:
```http
POST /api/v1/workflows/1/deactivate HTTP/1.1
Host: localhost:5678
X-N8N-API-KEY: {API_KEY}
```

**Response** (200 OK):
```json
{
  "data": {
    "id": "1",
    "active": false
  }
}
```

**Error Responses**:
- `401 Unauthorized`: Invalid or missing API key
- `404 Not Found`: Workflow ID does not exist
- `500 Internal Server Error`: N8n server error

---

## Endpoint: GET /executions

**Purpose**: List workflow executions (for monitoring/validation)

**Request**:
```http
GET /api/v1/executions?workflowId=1&limit=10 HTTP/1.1
Host: localhost:5678
X-N8N-API-KEY: {API_KEY}
```

**Query Parameters**:
- `workflowId`: Filter by workflow ID (optional)
- `limit`: Number of results (default: 20, max: 100)
- `status`: Filter by status ('success', 'error', 'waiting') (optional)

**Response** (200 OK):
```json
{
  "data": [
    {
      "id": "exec1",
      "workflowId": "1",
      "finished": true,
      "mode": "manual",
      "startedAt": "2025-01-23T14:00:00.000Z",
      "stoppedAt": "2025-01-23T14:00:05.000Z",
      "status": "success"
    }
  ],
  "nextCursor": null
}
```

**Error Responses**:
- `401 Unauthorized`: Invalid or missing API key
- `500 Internal Server Error`: N8n server error

---

## Deployment Integration

### Workflow Import Flow

```
1. GET /workflows (check if workflow exists by name)
2. If exists:
   - PATCH /workflows/:id (update existing)
3. If not exists:
   - POST /workflows (create new)
4. GET /workflows/:id (verify import)
5. POST /workflows/:id/activate (if workflow should be active)
```

### Workflow Export Flow

```
1. GET /workflows (list all workflows)
2. For each workflow:
   - GET /workflows/:id (get full workflow data)
   - Save to /workflows/{name}.json
```

### Deployment Verification

```
1. POST /workflows (import workflow)
2. GET /workflows/:id (verify workflow exists)
3. POST /workflows/:id/activate (activate if needed)
4. Wait 30 seconds
5. GET /executions?workflowId=:id&limit=1 (check for executions if trigger-based)
```

---

## Error Handling

### Retry Strategy

For transient errors (500, 503), implement exponential backoff:

```
Attempt 1: Immediate
Attempt 2: Wait 2 seconds
Attempt 3: Wait 4 seconds
Attempt 4: Wait 8 seconds
Max attempts: 4
```

### Error Messages

Map N8n API errors to user-friendly messages:

| N8n Error | User Message |
|-----------|--------------|
| `Workflow name already exists` | Workflow "{name}" already exists. Use --force to overwrite. |
| `Invalid node type` | Node type "{type}" not found. Ensure custom nodes are deployed. |
| `Connection references non-existent node` | Invalid connection: node "{node}" does not exist in workflow. |
| `Authentication failed` | N8n API authentication failed. Check N8N_API_KEY environment variable. |

---

## Rate Limiting

N8n API has no official rate limits, but implement client-side throttling:

- Max 10 concurrent requests
- 100ms delay between requests
- Batch operations when possible

---

## Health Check

**Endpoint**: GET /healthz

**Purpose**: Check if N8n is ready

**Request**:
```http
GET /healthz HTTP/1.1
Host: localhost:5678
```

**Response** (200 OK):
```json
{
  "status": "ok"
}
```

**Used For**:
- Deployment verification
- Local N8n startup confirmation
- Pre-deployment checks

---

## API Client Implementation

### TypeScript Interface

```typescript
interface N8nApiClient {
  // Workflows
  listWorkflows(): Promise<Workflow[]>;
  getWorkflow(id: string): Promise<Workflow>;
  createWorkflow(workflow: WorkflowCreate): Promise<Workflow>;
  updateWorkflow(id: string, workflow: WorkflowUpdate): Promise<Workflow>;
  deleteWorkflow(id: string): Promise<void>;
  activateWorkflow(id: string): Promise<void>;
  deactivateWorkflow(id: string): Promise<void>;
  
  // Executions
  listExecutions(workflowId?: string, limit?: number): Promise<Execution[]>;
  
  // Health
  healthCheck(): Promise<boolean>;
}
```

### Usage Example

```typescript
const client = new N8nApiClient({
  baseUrl: process.env.N8N_PROD_URL,
  apiKey: process.env.N8N_API_KEY
});

// Import workflow
const workflowJson = JSON.parse(fs.readFileSync('workflows/my-workflow.json'));
const imported = await client.createWorkflow(workflowJson);
console.log(`Imported workflow: ${imported.id}`);

// Verify
const workflow = await client.getWorkflow(imported.id);
console.log(`Verified: ${workflow.name}`);

// Activate
await client.activateWorkflow(imported.id);
console.log(`Activated: ${workflow.name}`);
```
