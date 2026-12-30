import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));

// 1. Strict n8n Verified Community Node package.json rules
assert.ok(pkg.name.startsWith('n8n-nodes-'), 'Package name must start with n8n-nodes-');
assert.ok(pkg.keywords.includes('n8n-community-node-package'), 'Must include n8n-community-node-package keyword');
assert.equal(pkg.dependencies, undefined, 'Verified n8n community nodes must have ZERO runtime dependencies');
assert.equal(pkg.n8n.n8nNodesApiVersion, 1);

// 2. Compiled dist exports check
const { MenaCommerceIntelApi } = require(path.resolve('dist/credentials/MenaCommerceIntelApi.credentials.js'));
const { MenaCommerceIntel } = require(path.resolve('dist/nodes/MenaCommerceIntel/MenaCommerceIntel.node.js'));

const cred = new MenaCommerceIntelApi();
assert.equal(cred.name, 'menaCommerceIntelApi');
assert.equal(cred.authenticate.type, 'generic');

const node = new MenaCommerceIntel();
assert.equal(node.description.name, 'menaCommerceIntel');
assert.equal(node.description.usableAsTool, true);
assert.ok(fs.existsSync(path.resolve('dist/nodes/MenaCommerceIntel/menaCommerce.svg')));

// 3. Zero banned Node.js built-in imports in compiled dist/
const nodeJs = fs.readFileSync(path.resolve('dist/nodes/MenaCommerceIntel/MenaCommerceIntel.node.js'), 'utf8');
for (const mod of ['child_process', 'node:fs', 'require("fs")', 'node:net', 'node:http']) {
    assert.ok(!nodeJs.includes(mod), `Banned import ${mod} found in compiled node`);
}

console.log('PASS: n8n-nodes-mena-commerce-intel passed all Verified Community Node checks (0 errors).');
