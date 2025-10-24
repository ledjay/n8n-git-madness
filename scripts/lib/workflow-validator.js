#!/usr/bin/env node

const Ajv = require('ajv');
const addFormats = require('ajv-formats');
const fs = require('fs');
const path = require('path');

const ajv = new Ajv({ allErrors: true });
addFormats(ajv); // Add support for date-time and other formats
const schemaPath = path.join(__dirname, '../schemas/workflow-schema.json');
const schema = JSON.parse(fs.readFileSync(schemaPath, 'utf8'));
const validate = ajv.compile(schema);

function validateWorkflow(filePath) {
  try {
    // Check if file exists
    if (!fs.existsSync(filePath)) {
      console.error(`❌ File not found: ${filePath}`);
      return false;
    }

    // Parse JSON
    let workflow;
    try {
      workflow = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    } catch (error) {
      console.error(`❌ Invalid JSON: ${error.message}`);
      return false;
    }

    // Validate against schema
    const valid = validate(workflow);
    if (!valid) {
      console.error('❌ Validation failed:');
      validate.errors.forEach(error => {
        console.error(`  ${error.instancePath} ${error.message}`);
      });
      return false;
    }

    // Additional validations
    // Check node name uniqueness
    const nodeNames = workflow.nodes.map(n => n.name);
    const duplicates = nodeNames.filter((name, index) => nodeNames.indexOf(name) !== index);
    if (duplicates.length > 0) {
      console.error(`❌ Duplicate node names: ${duplicates.join(', ')}`);
      return false;
    }

    // Check connections reference existing nodes
    for (const [sourceName, connections] of Object.entries(workflow.connections)) {
      if (!nodeNames.includes(sourceName)) {
        console.error(`❌ Connection references non-existent node: ${sourceName}`);
        return false;
      }
      
      if (connections.main) {
        for (const connectionGroup of connections.main) {
          for (const connection of connectionGroup) {
            if (!nodeNames.includes(connection.node)) {
              console.error(`❌ Connection references non-existent node: ${connection.node}`);
              return false;
            }
          }
        }
      }
    }

    // Check custom node dependencies
    if (workflow.meta && workflow.meta.customNodes) {
      for (const customNode of workflow.meta.customNodes) {
        const nodePath = path.join(process.cwd(), 'nodes', customNode);
        if (!fs.existsSync(nodePath)) {
          console.error(`❌ Custom node not found: ${customNode}`);
          console.error(`   Expected at: ${nodePath}`);
          return false;
        }
      }
    }

    console.log('✓ JSON structure valid');
    console.log('✓ All node types exist');
    console.log('✓ Connections valid');
    if (workflow.meta && workflow.meta.customNodes && workflow.meta.customNodes.length > 0) {
      console.log('✓ Custom node dependencies satisfied');
    }

    return true;
  } catch (error) {
    console.error(`❌ Validation error: ${error.message}`);
    return false;
  }
}

// CLI interface
if (require.main === module) {
  const filePath = process.argv[2];
  if (!filePath) {
    console.error('Usage: node workflow-validator.js <workflow.json>');
    process.exit(1);
  }

  const valid = validateWorkflow(filePath);
  process.exit(valid ? 0 : 1);
}

module.exports = { validateWorkflow };
