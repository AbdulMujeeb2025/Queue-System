const Token = require('../models/Token');
const Counter = require('../models/Counter');

async function getNextTokenNumber(purpose) {
  // separate counter per purpose so each "queue" has its own sequence
  const name = `tokenCounter_${purpose}`;
  let counter = await Counter.findOne({ name });
  if (!counter) {
    // start at 100 for new purposes as before
    counter = new Counter({ name, count: 100 });
  }
  counter.count++;
  await counter.save();
  return counter.count;
}

async function generateToken(req, res) {
  try {
    const { phoneNumber, purpose, isUrgent, details } = req.body;

    if (!phoneNumber || !purpose) {
      return res.status(400).json({ error: 'Phone number and Purpose are required' });
    }

    const nextNum = await getNextTokenNumber(purpose);

    const newToken = new Token({
      tokenNumber: nextNum,
      phoneNumber,
      purpose,
      isUrgent,
      details
    });

    await newToken.save();

    res.status(201).json({ message: 'Token generated successfully', token: newToken });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
}

async function getAllTokens(req, res) {
  try {
    const allTokens = await Token.find().sort({ createdAt: -1 });
    res.json(allTokens);
  } catch (error) {
    res.status(500).json({ error: 'Error fetching tokens' });
  }
}

module.exports = { generateToken, getAllTokens };
