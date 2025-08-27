import express from "express";
import { ENV } from "./config/env.js";

const app = express();

const PORT = ENV.PORT;

console.log(ENV.MONGO_URI);

app.get("/", (req, res) => {
  res.send("Hello World!!");
});

app.listen(PORT, () => {
  console.log("Your app is running on port", PORT);
});
