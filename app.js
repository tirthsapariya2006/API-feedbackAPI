const express = require('express');
const app = express();
const port = 3000;
const bodyParser = require('body-parser');
const feedbackRouter = require('./routes/feedback');

app.use(bodyParser.json());
app.use('/feedback', feedbackRouter);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});