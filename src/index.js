const express = require('express');
const authRoutes = require('./routes/authRoutes');
const checkoutRoutes = require('./routes/checkoutRoutes');
const healthRoutes = require('./routes/healthRoutes');
const swaggerRoutes = require('./routes/swaggerRoutes');

const app = express();
app.use(express.json());

app.use('/api', authRoutes);
app.use('/api', checkoutRoutes);
app.use('/api', healthRoutes);
app.use('/api', swaggerRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
