const router = require('express').Router();
const auth = require('../middleware/auth');
const Client = require('../models/Client');

router.use(auth);

const handle = fn => async (req, res) => {
  try { await fn(req, res); }
  catch (err) { res.status(400).json({ message: err.message }); }
};

router.get('/', handle(async (req, res) => {
  res.json(await Client.find({ userId: req.user.id }));
}));

router.post('/', handle(async (req, res) => {
  res.status(201).json(await Client.create({ ...req.body, userId: req.user.id }));
}));

router.put('/:id', handle(async (req, res) => {
  const { userId, ...data } = req.body || {};
  const client = await Client.findOneAndUpdate(
    { _id: req.params.id, userId: req.user.id }, data,
    { returnDocument: 'after', runValidators: true });
  if (!client) return res.status(404).json({ message: 'Client nahi mila' });
  res.json(client);
}));

router.delete('/:id', handle(async (req, res) => {
  const client = await Client.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
  if (!client) return res.status(404).json({ message: 'Client nahi mila' });
  res.json({ message: 'Client delete ho gaya' });
}));

module.exports = router;