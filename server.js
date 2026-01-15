const express = require('express');
const fetch = (...args) =>
  import('node-fetch').then(({default: fetch}) => fetch(...args));

const app = express();
app.use(express.static('public'));

const HOME_BRIDGE = 'https://floors-wise-nose-lectures.trycloudflare.com';

app.get('/toggle/:state', async (req, res) => {
  const state = req.params.state;
  await fetch(`${HOME_BRIDGE}/${state}`);
  res.json({ success: true });
});

app.get('/status', async (req, res) => {
  const r = await fetch(`${HOME_BRIDGE}/status`);
  const j = await r.json();
  res.json(j);
});

app.listen(3000, () =>
  console.log('☁️ Render server running')
);
