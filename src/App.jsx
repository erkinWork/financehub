// create-project.js
// Usage:
//   1. Copy the FinanceHub app code from the artifact and save it as App.jsx
//      in the SAME folder as this script.
//   2. Run:  node create-project.js
//   3. A folder called "financehub" is created, ready to zip or push to GitHub.

const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, 'financehub');

const files = {
  'package.json': JSON.stringify({
    name: 'financehub',
    private: true,
    version: '1.0.0',
    type: 'module',
    scripts: {
      dev: 'vite',
      build: 'vite build',
      preview: 'vite preview',
    },
    dependencies: {
      react: '^18.3.1',
      'react-dom': '^18.3.1',
      recharts: '^2.12.7',
      'lucide-react': '^0.383.0',
    },
    devDependencies: {
      '@vitejs/plugin-react': '^4.3.0',
      vite: '^5.4.0',
    },
  }, null, 2) + '\n',

  'vite.config.js': `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // For GitHub Pages, uncomment and set to your repo name:
  // base: '/financehub/',
});
`,

  'index.html': `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>FinanceHub</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
`,

  'src/main.jsx': `import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
`,

  'src/index.css': `body { margin: 0; }
* { box-sizing: border-box; }
`,

  '.gitignore': `node_modules
dist
.env
.env.*
.DS_Store
`,

  'README.md': `# FinanceHub

A demo accounting app built with React, Vite, Recharts and Lucide.

Features: dashboard, invoices, expenses, reports, customers, and a simulated
HMRC Making Tax Digital (VAT) flow.

## Run locally

    npm install
    npm run dev

## Build

    npm run build

## Important

This is a demo. Sample data is hard-coded and the HMRC connection and VAT
submission are simulated. A real MTD integration needs a backend for the
OAuth flow and API calls. Never commit client secrets or tokens.
`,
};

for (const [name, content] of Object.entries(files)) {
  const full = path.join(root, name);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content);
}

const appSrc = path.join(__dirname, 'App.jsx');
if (fs.existsSync(appSrc)) {
  fs.copyFileSync(appSrc, path.join(root, 'src', 'App.jsx'));
  console.log('Done. Project created in ./financehub (App.jsx included).');
} else {
  console.log('Project created in ./financehub, but App.jsx was NOT found.');
  console.log('Save the app code as App.jsx next to this script and run it again.');
}
