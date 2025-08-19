const express = require('express');
const bodyParser = require('body-parser');
const { v4: uuidv4 } = require('uuid');
const app = express();
app.use(bodyParser.json());

// In-memory store for sessions (demo only)
const sessions = {};

app.get('/health', (req, res) => res.json({status:'ok'}));

// Start a lab session - lightweight stub
app.post('/labs/sessions', (req, res) => {
  const { user_id, lab_id, duration_minutes = 30 } = req.body;
  if (!user_id || !lab_id) return res.status(400).json({error:'user_id and lab_id required'});
  const id = uuidv4();
  const now = new Date();
  const expires = new Date(now.getTime() + duration_minutes*60000);
  sessions[id] = {
    id, user_id, lab_id, status:'provisioning', started_at: now.toISOString(), expires_at: expires.toISOString(),
    k8s_namespace: `lab-${id.slice(0,8)}`
  };
  // In a real system we would enqueue a provisioning job. Here we'll simulate.
  setTimeout(()=>{ sessions[id].status = 'ready'; sessions[id].pod = `pod-${id.slice(0,8)}`; }, 1500);
  res.status(201).json(sessions[id]);
});

app.get('/labs/sessions/:id', (req, res) => {
  const s = sessions[req.params.id];
  if (!s) return res.status(404).json({error:'not found'});
  res.json(s);
});

const port = process.env.PORT||4000;
app.listen(port, ()=>console.log(`Backend running on ${port}`));
