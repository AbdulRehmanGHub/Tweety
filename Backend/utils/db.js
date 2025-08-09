const mongoose = require("mongoose");

async function connectToDatabase(uri) {
  if (!uri) throw new Error("MONGO_URI is missing");
  mongoose.set("strictQuery", true);
  await mongoose.connect(uri, {
    autoIndex: true,
  });
  return mongoose.connection;
}

module.exports = { connectToDatabase };
