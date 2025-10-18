const express = require('express');
const cors = require('cors');
const userRoutes = require('./routes/userRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api', userRoutes);

// health
app.get('/health', (req,res)=>res.json({ ok:true }));

app.use(errorHandler);

module.exports = app;
