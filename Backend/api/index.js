const path = require("path");
const dotenv = require("dotenv");
const serverless = require("serverless-http");
const { connectToDatabase } = require("../utils/db");
const app = require("../app-core");

dotenv.config({ path: path.resolve(__dirname, "../../.env") });

let cachedHandler;

module.exports = async function handler(req, res) {
  if (!cachedHandler) {
    await connectToDatabase(process.env.MONGO_URI);
    cachedHandler = serverless(app);
  }
  return cachedHandler(req, res);
};


