/**
 * Rankdin – Express Backend Server
 * Entry point: sets up middleware, routes, and starts listening
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const candidatesRouter = require('./routes/candidates');
const uploadRouter    = require('./routes/upload');
const n8nRouter       = require('./routes/n8n');

const app = express();
const PORT = process.env.PORT || 3001;

// ── Middleware ──────────────────────────────────────────────────────────────
app.use(cors({ origin: 'http://localhost:5173' })); // Vite dev server
app.use(express.json());

// Serve uploaded resumes as static files
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

// ── Routes ──────────────────────────────────────────────────────────────────
app.use('/candidates',    candidatesRouter);
app.use('/upload-resume', uploadRouter);
app.use('/n8n',           n8nRouter);

// ── Health check ────────────────────────────────────────────────────────────
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ── Global error handler ────────────────────────────────────────────────────
app.use((err, _req, res, _next) => {
  console.error('❌ Unhandled error:', err.message);
  res.status(500).json({ error: err.message || 'Internal server error' });
});

// ── Start ───────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀 Rankdin backend running at http://localhost:${PORT}`);
  console.log(`   Health: http://localhost:${PORT}/health`);
  console.log(`   Candidates: http://localhost:${PORT}/candidates\n`);
});
