const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/slides.json', (req, res) => {
  res.sendFile(__dirname + '/slides.json');
});

app.use('/attachments', express.static('attachments'));

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Content server running on http://localhost:${PORT}`);
});