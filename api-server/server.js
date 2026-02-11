const express = require('express');

const app = express();
const port = 4000;

app.get('/api/hello', (req, res) => {
  res.json({
    message: 'Hello from the API server',
    time: new Date().toISOString(),
  });
});

app.listen(port, () => {
  console.log(`API server listening on http://localhost:${port}`);
});
