const { getDatabase } = require('../config/database');
const { MONGODB_COLLECTION_NAME } = require('../config/constants');

const healthController = {
  // Health check endpoint
  checkHealth: async (req, res) => {
    try {
      const db = getDatabase();
      const collection = db.collection(MONGODB_COLLECTION_NAME);
      const count = await collection.countDocuments({});
      res.json({
        success: true,
        message: 'Server is running',
        database: 'connected',
        orderCount: count
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: 'Server error',
        error: error.message
      });
    }
  }
};

module.exports = healthController;
