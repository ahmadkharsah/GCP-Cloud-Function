const express = require('express');
const app = express();
const port = process.env.PORT || 8080;

app.get('/', (req, res) => {
  res.send('Hello World from Node.js in Docker!');
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
