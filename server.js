const express = require('express');
const blocksRoute = require('./routes/blocks');
const txRoute = require('./routes/tx');


const app = express();
const PORT = 3000;


app.use('/blocks', blocksRoute);
app.use('/tx', txRoute);


app.get('/', (req, res) => {
res.send('Mini Blockchain Explorer API');
});


app.listen(PORT, () => {
console.log(`Server running on http://localhost:${PORT}`);
});