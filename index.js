import app from "./app.js";
import configdata from "./config.js";
import dbConnect from "./db.js";

const {PORT} = configdata;

dbConnect()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
    app.on("error", (error) => {
      console.error("Server Error", error.message);
      throw error;
    });
  })
  .catch((err) => {
    console.log(`DB connection failed : ${err}`);
    process.exit(1);
  });