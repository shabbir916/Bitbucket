require("dotenv").config();
const app = require("./src/app");
const PORT = process.env.PORT || 5000;

require("./src/config/db");

async function startServer() {
  try {
    app.listen(PORT, () => {
      console.log(
        `Server is started on port ${PORT} and is ready to listen request`,
      );
    });
  } catch (error) {
    console.error("Server startUp failed:", error);
    process.exit(1);
  }
}
startServer();
