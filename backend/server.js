require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.send('Invoice Generator API chal rahi hai'));

// har request se pehle database connection ka intezar
app.use(async (req, res, next) => {
  try {
    if (mongoose.connection.readyState !== 1)
      await mongoose.connect(process.env.MONGO_URI);
    next();
  } catch (err) {
    console.log('DB error:', err.message);
    res.status(500).json({ message: 'Database connect nahi hua' });
  }
});

app.use('/api/auth', require('./routes/auth'));
app.use('/api/clients', require('./routes/clients'));
app.use('/api/invoices', require('./routes/invoices'));
app.use('/api/admin', require('./routes/admin'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server: http://localhost:${PORT}`));