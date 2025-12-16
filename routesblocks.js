const express = require('express');
const axios = require('axios');
const router = express.Router();


// Fetch latest Ethereum blocks (mock/simple example)
router.get('/', async (req, res) => {
try {
const response = await axios.get('https://api.blockcypher.com/v1/eth/main');


res.json({
height: response.data.height,
hash: response.data.hash,
time: response.data.time
});
} catch (error) {
res.status(500).json({ error: 'Failed to fetch block data' });
}
});


module.exports = router;