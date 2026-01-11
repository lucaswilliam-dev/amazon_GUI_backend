# Backend API Structure

This backend is structured using a modular architecture for better maintainability and scalability.

## Directory Structure

```
backend/
├── config/           # Configuration files
│   ├── constants.js  # Application constants and configuration
│   └── database.js   # MongoDB connection and database utilities
├── controllers/      # Business logic controllers
│   ├── ordersController.js
│   ├── profitController.js
│   └── healthController.js
├── routes/           # Route definitions
│   ├── orders.js
│   ├── profit.js
│   └── health.js
├── middleware/       # Custom middleware
│   └── errorHandler.js
├── index.js          # Main application entry point
└── package.json
```

## API Endpoints

### Orders
- `GET /api/orders` - Get all orders with pagination
  - Query params: `page` (default: 1), `limit` (default: 100)
- `GET /api/orders/:orderNumber` - Get a single order by order number

### Profit
- `GET /api/profit/:period` - Get profit summaries by period
  - Period options: `daily`, `weekly`, `monthly`, `yearly`

### Health
- `GET /api/health` - Health check endpoint

## Configuration

Configuration is managed in `config/constants.js`. You can override defaults using environment variables:

- `MONGODB_CONNECTION_STRING` - MongoDB connection string (default: `mongodb://localhost:27017/`)
- `PORT` - Server port (default: `5000`)

## Database

The database connection is managed in `config/database.js`. It provides:
- `connectToMongoDB()` - Establish connection
- `getDatabase()` - Get database instance
- `getClient()` - Get MongoDB client
- `closeConnection()` - Close connection gracefully

## Error Handling

Global error handling is implemented in `middleware/errorHandler.js`:
- 404 handler for unknown routes
- Global error handler for unhandled errors

## Running the Server

```bash
npm install
npm start
```

The server will start on `http://localhost:5000` (or the port specified in environment variables).
