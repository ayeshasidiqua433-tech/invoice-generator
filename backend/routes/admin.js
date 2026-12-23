const router = require('express').Router();
const auth = require('../middleware/auth');
const User = require('../models/User');

router.get('/users', auth, async (req, res) => {
  if (req.user.role !== 'admin')
    return res.status(403).json({ message: 'Sirf admin ke liye' });
  try {
    res.json(await User.find().select('name email role'));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;