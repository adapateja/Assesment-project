const mongoose = require('mongoose');

module.exports = async function connectDB() {
  const url = process.env.DB_URL;
  if (!url) throw new Error('DB_URL not defined in .env');
  await mongoose.connect(url, { useNewUrlParser: true, useUnifiedTopology: true });
  console.log('MongoDB connected');
};
