const { MongoClient } = require('mongodb');
const { MONGODB_CONNECTION_STRING, MONGODB_DATABASE_NAME } = require('./constants');

let db = null;
let client = null;

async function connectToMongoDB() {
  try {
    if (client && db) {
      return { client, db };
    }

    client = new MongoClient(MONGODB_CONNECTION_STRING);
    await client.connect();
    db = client.db(MONGODB_DATABASE_NAME);
    console.log('Connected to MongoDB successfully');
    return { client, db };
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
    throw error;
  }
}

function getDatabase() {
  if (!db) {
    throw new Error('Database not connected. Call connectToMongoDB() first.');
  }
  return db;
}

function getClient() {
  if (!client) {
    throw new Error('MongoDB client not connected. Call connectToMongoDB() first.');
  }
  return client;
}

async function closeConnection() {
  if (client) {
    await client.close();
    client = null;
    db = null;
    console.log('MongoDB connection closed');
  }
}

module.exports = {
  connectToMongoDB,
  getDatabase,
  getClient,
  closeConnection
};
