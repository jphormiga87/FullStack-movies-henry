const mongoose = require("mongoose");
require("dotenv").config();
MONGO_URI = process.env.MONGO_URI;

const dbCon = async () => {
  //await mongoose.connect(
  //  "mongodb+srv://jphormiga87:WA8q0AKHmafbMFop@jphormiga87.sjpxnqg.mongodb.net/M2?appName=jphormiga87"
  //);
  await mongoose.connect(MONGO_URI);
};

module.exports = dbCon;
