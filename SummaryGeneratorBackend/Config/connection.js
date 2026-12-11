const mongoose = require("mongoose");

async function DatabaseConnection() {
  const connection = process.env.Connection;

  if (!connection) {
    throw new Error("MongoDB connection string (Connection) is not configured.");
  }

  await mongoose.connect(connection);
  console.log("MongoDB connected successfully");
}

module.exports = DatabaseConnection;
