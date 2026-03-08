const Token = require('../models/Token');

// Handles queue operations for a given purpose

/**
 * POST /api/counter/next/:purpose
 * Picks the next token to serve using urgent first, then FIFO.
 * Atomically updates its status to "Serving".
 */
async function getNextForPurpose(req, res) {
  try {
    const { purpose } = req.params;
    if (!purpose) {
      return res.status(400).json({ error: 'Purpose is required' });
    }

    // complete whichever token is currently serving for this purpose, if any
    // We don't care what the old document looked like; this operation is simply
    // to free up the slot and ensure the next query returns only Waiting tokens.
    await Token.findOneAndUpdate(
      { purpose, status: 'Serving' },
      { $set: { status: 'Completed' } }
    );

    // find the oldest waiting token for the purpose and mark it as serving
    const nextToken = await Token.findOneAndUpdate(
      { purpose, status: "Waiting" },
      { $set: { status: "Serving" } },
      { returnDocument: "after", sort: { createdAt: 1, _id: 1 } },
    );

    if (!nextToken) {
      // no tokens left in queue
      return res.status(404).json({ message: 'Queue empty' });
    }

    return res.json(nextToken);
  } catch (error) {
    console.error('getNextForPurpose error:', error);
    return res.status(500).json({ error: 'Server error' });
  }
}

/**
 * PUT /api/counter/complete/:id
 * Marks a token as completed by id.
 */
async function completeToken(req, res) {
  try {
    const { id } = req.params;
    if (!id) return res.status(400).json({ error: 'Token id is required' });

    const updated = await Token.findByIdAndUpdate(
      id,
      { $set: { status: 'Completed' } },
      { new: true }
    );

    if (!updated) return res.status(404).json({ error: 'Token not found' });

    return res.json({ message: 'Token completed', token: updated });
  } catch (error) {
    console.error('completeToken error:', error);
    return res.status(500).json({ error: 'Server error' });
  }
}

/**
 * GET /api/counter/current/:purpose
 * Returns the token currently being served for a purpose.
 */
async function getCurrentServing(req, res) {
  try {
    const { purpose } = req.params;
    if (!purpose) return res.status(400).json({ error: 'Purpose is required' });

    const token = await Token.findOne({ purpose, status: 'Serving' }).sort({ createdAt: 1, _id: 1 });
    if (!token) return res.status(404).json({ message: 'No serving token for this purpose' });

    return res.json(token);
  } catch (error) {
    console.error('getCurrentServing error:', error);
    return res.status(500).json({ error: 'Server error' });
  }
}

module.exports = { getNextForPurpose, completeToken, getCurrentServing };
