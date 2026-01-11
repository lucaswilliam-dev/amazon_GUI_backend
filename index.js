const express = require('express');
const cors = require('cors');
const { connectToMongoDB, closeConnection } = require('./config/database');
const { PORT, MONGODB_DATABASE_NAME, MONGODB_COLLECTION_NAME } = require('./config/constants');
const { errorHandler, notFoundHandler } = require('./middleware/errorHandler');

// Import routes
const ordersRoutes = require('./routes/orders');
const profitRoutes = require('./routes/profit');
const healthRoutes = require('./routes/health');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/orders', ordersRoutes);
app.use('/api/profit', profitRoutes);
app.use('/api/health', healthRoutes);

// 404 handler (must be after all routes)
app.use(notFoundHandler);

// Error handler (must be last)
app.use(errorHandler);

// Start server
async function startServer() {
  try {
    await connectToMongoDB();
    app.listen(PORT, () => {
      console.log(`Backend server running on http://localhost:${PORT}`);
      console.log(`MongoDB: ${MONGODB_DATABASE_NAME}.${MONGODB_COLLECTION_NAME}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('\nShutting down server...');
  await closeConnection();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  console.log('\nShutting down server...');
  await closeConnection();
  process.exit(0);
});

startServer();
