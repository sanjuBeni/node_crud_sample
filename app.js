import express from "express";
import cors from "cors";
import config from "./config.js"
import router from "./routes.js";

const app = express();

console.log(config.PORT);


app.use(cors());

app.use(express.json());

app.use(express.urlencoded());

app.use("/api/v1", router);

export default app;