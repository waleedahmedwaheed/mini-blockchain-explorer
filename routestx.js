const express = require('express');
const axios = require('axios');
const router = express.Router();


// Fetch transaction details by hash
router.get('/:hash', async (req, res) => {
const txHash = req.params.hash;


try {
const response = await axios.get(`https://api.blockcypher.com/v1/eth/main/txs/${txHash}`);


res.json({
hash: response.data.hash,
total: response.data.total,
fees: response.data.fees,
confirmations: response.data.confirmations
});
} catch (error) {
res.status(500).json({ error: 'Failed to fetch transaction data' });
}
});


module.exports = router;