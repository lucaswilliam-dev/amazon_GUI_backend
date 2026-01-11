const { getDatabase } = require('../config/database');
const { PROFIT_COLLECTIONS } = require('../config/constants');

const profitController = {
  // Get profit data for a specific period type
  getProfitByPeriod: async (req, res) => {
    try {
      const { period } = req.params;
      const db = getDatabase();
      
      // Map period to collection name
      const collectionMap = {
        daily: PROFIT_COLLECTIONS.DAILY,
        weekly: PROFIT_COLLECTIONS.WEEKLY,
        monthly: PROFIT_COLLECTIONS.MONTHLY,
        yearly: PROFIT_COLLECTIONS.YEARLY
      };
      
      const collectionName = collectionMap[period];
      
      if (!collectionName) {
        return res.status(400).json({
          success: false,
          error: 'Invalid period type. Must be: daily, weekly, monthly, or yearly'
        });
      }
      
      const collection = db.collection(collectionName);
      const profits = await collection
        .find({})
        .sort({ period_key: -1 })
        .toArray();
      
      res.json({
        success: true,
        data: profits
      });
    } catch (error) {
      console.error(`Error fetching ${req.params.period} profit:`, error);
      res.status(500).json({
        success: false,
        error: `Failed to fetch ${req.params.period} profit`,
        message: error.message
      });
    }
  }
};

module.exports = profitController;
