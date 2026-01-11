module.exports = {
  MONGODB_CONNECTION_STRING: process.env.MONGODB_CONNECTION_STRING || "mongodb://localhost:27017/",
  MONGODB_DATABASE_NAME: "amazon",
  MONGODB_COLLECTION_NAME: "unshipped_orders",
  PORT: process.env.PORT || 5000,
  ORDER_COLLECTIONS: {
    unshipped: 'unshipped_orders',
    pending: 'pending_orders',
    canceled: 'canceled_orders',
    cancelled: 'canceled_orders', // Alias for cancelled
    shipped: 'shipped_orders'
  },
  PROFIT_COLLECTIONS: {
    DAILY: 'daily_profit',
    WEEKLY: 'weekly_profit',
    MONTHLY: 'monthly_profit',
    YEARLY: 'yearly_profit'
  }
};
