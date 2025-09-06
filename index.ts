import express from 'express';

const app = express();

app.get('/ping', (_req, res) => {
  console.log('pong');
  res.send('pong');
});

const PORT = 3003;

app.listen(PORT, () => {
  console.log(`Server Listening on Port ${PORT}`)
});
