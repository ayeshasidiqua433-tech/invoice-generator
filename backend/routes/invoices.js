const router = require('express').Router();
const auth = require('../middleware/auth');
const Invoice = require('../models/Invoice');
const Client = require('../models/Client');

router.use(auth);

const handle = fn => async (req, res) => {
  try { await fn(req, res); }
  catch (err) { res.status(400).json({ message: err.message }); }
};

const getTotal = ({ items, tax, discount }) => {
  const sub = items.reduce((sum, i) => sum + i.quantity * i.price, 0);
  return Math.max(sub + (sub * tax) / 100 - discount, 0);
};

// client isi user ka hona chahiye
const ownsClient = (id, userId) => Client.exists({ _id: id, userId });

router.get('/', handle(async (req, res) => {
  res.json(await Invoice.find({ userId: req.user.id }).populate('clientId'));
}));

router.post('/', handle(async (req, res) => {
  if (!await ownsClient(req.body.clientId, req.user.id))
    return res.status(404).json({ message: 'Client nahi mila' });
  const invoice = new Invoice({
    ...req.body, userId: req.user.id, invoiceNumber: 'INV-' + Date.now()
  });
  invoice.total = getTotal(invoice);
  res.status(201).json(await invoice.save());
}));

router.put('/:id', handle(async (req, res) => {
  const invoice = await Invoice.findOne({ _id: req.params.id, userId: req.user.id });
  if (!invoice) return res.status(404).json({ message: 'Invoice nahi mili' });
  const { userId, invoiceNumber, ...data } = req.body;
  if (data.clientId && !await ownsClient(data.clientId, req.user.id))
    return res.status(404).json({ message: 'Client nahi mila' });
  invoice.set(data);
  invoice.total = getTotal(invoice);
  res.json(await invoice.save());
}));

router.delete('/:id', handle(async (req, res) => {
  const invoice = await Invoice.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
  if (!invoice) return res.status(404).json({ message: 'Invoice nahi mili' });
  res.json({ message: 'Invoice delete ho gayi' });
}));

module.exports = router;