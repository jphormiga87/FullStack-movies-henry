const app = require("./src/server");
const dbCon = require("./src/config/dbCon");

dbCon()
  .then(() => {
    app.listen(3000, () => {
      console.log("Server listening on port 3000");
    });
  })
  .catch((err) => {
    console.error("Failed to connect to the database:", err.message);
  });
