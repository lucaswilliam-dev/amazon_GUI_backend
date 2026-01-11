const { getDatabase } = require('../config/database');
const { MONGODB_COLLECTION_NAME, ORDER_COLLECTIONS } = require('../config/constants');

const ordersController = {
  // Get all orders with pagination by order type
  getAllOrders: async (req, res) => {
    try {
      const db = getDatabase();
      const { orderType } = req.params;
      
      // Get collection name based on order type
      let collectionName = MONGODB_COLLECTION_NAME; // default
      if (orderType && ORDER_COLLECTIONS[orderType]) {
        collectionName = ORDER_COLLECTIONS[orderType];
      }
      
      const collection = db.collection(collectionName);
      
      // Get query parameters for pagination/filtering
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 100;
      const skip = (page - 1) * limit;
      
      // Fetch orders (sorted by scraped_at descending to show newest first)
      // Note: MongoDB will return empty array if collection doesn't exist
      const orders = await collection
        .find({})
        .sort({ scraped_at: -1 })
        .skip(skip)
        .limit(limit)
        .toArray();
      
      // Get total count for pagination
      const totalCount = await collection.countDocuments({});
      
      res.json({
        success: true,
        data: orders || [],
        orderType: orderType || 'unshipped',
        collection: collectionName,
        pagination: {
          page,
          limit,
          total: totalCount || 0,
          totalPages: Math.ceil((totalCount || 0) / limit)
        }
      });
    } catch (error) {
      console.error('Error fetching orders:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to fetch orders',
        message: error.message
      });
    }
  },

  // Get a single order by order_number (searches across all collections)
  getOrderByNumber: async (req, res) => {
    try {
      const db = getDatabase();
      const { orderNumber } = req.params;
      const { orderType } = req.query;
      
      // If orderType is specified, search only that collection
      if (orderType && ORDER_COLLECTIONS[orderType]) {
        const collection = db.collection(ORDER_COLLECTIONS[orderType]);
        const order = await collection.findOne({ order_number: orderNumber });
        
        if (!order) {
          return res.status(404).json({
            success: false,
            error: 'Order not found'
          });
        }
        
        return res.json({
          success: true,
          data: order
        });
      }
      
      // Otherwise, search across all collections
      const collections = Object.values(ORDER_COLLECTIONS);
      for (const collectionName of collections) {
        const collection = db.collection(collectionName);
        const order = await collection.findOne({ order_number: orderNumber });
        if (order) {
          return res.json({
            success: true,
            data: order,
            collection: collectionName
          });
        }
      }
      
      res.status(404).json({
        success: false,
        error: 'Order not found'
      });
    } catch (error) {
      console.error('Error fetching order:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to fetch order',
        message: error.message
      });
    }
  }
};

module.exports = ordersController;
