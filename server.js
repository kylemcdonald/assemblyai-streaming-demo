require('dotenv').config();

const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const path = require('path');

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

const ASSEMBLYAI_API_KEY = process.env.ASSEMBLYAI_API_KEY;
const ASSEMBLYAI_WS_URL = `wss://streaming.assemblyai.com/v3/ws?token=${ASSEMBLYAI_API_KEY}`;

app.use(express.static(path.join(__dirname, 'public')));

wss.on('connection', (browserWs) => {
  console.log('Browser connected');

  // Connect to AssemblyAI
  const assemblyWs = new WebSocket(ASSEMBLYAI_WS_URL);

  assemblyWs.on('open', () => {
    console.log('Connected to AssemblyAI');
    browserWs.send(JSON.stringify({ type: 'status', message: 'Connected to AssemblyAI' }));
  });

  assemblyWs.on('message', (data) => {
    const message = JSON.parse(data.toString());
    console.log('AssemblyAI message:', JSON.stringify(message, null, 2));

    // Forward to browser
    browserWs.send(JSON.stringify({ type: 'assemblyai', data: message }));
  });

  assemblyWs.on('error', (error) => {
    console.error('AssemblyAI error:', error.message);
    browserWs.send(JSON.stringify({ type: 'error', message: error.message }));
  });

  assemblyWs.on('close', (code, reason) => {
    console.log('AssemblyAI disconnected:', code, reason.toString());
    browserWs.send(JSON.stringify({ type: 'status', message: 'AssemblyAI disconnected' }));
  });

  // Handle audio from browser
  browserWs.on('message', (data) => {
    if (assemblyWs.readyState === WebSocket.OPEN) {
      // Forward audio to AssemblyAI
      assemblyWs.send(data);
    }
  });

  browserWs.on('close', () => {
    console.log('Browser disconnected');
    if (assemblyWs.readyState === WebSocket.OPEN) {
      assemblyWs.close();
    }
  });
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
