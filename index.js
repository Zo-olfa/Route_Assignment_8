import "./src/config/env.config.js";
import express from "express";
import { bootstrap } from "./src/app.controller.js";
const app = express();
const PORT = process.env.PORT || 80;

bootstrap(app, express);

const server = app.listen(PORT, () => {
  console.log(`Server is running on http://${process.env.APP_HOST || "localhost"}:${PORT}`);
});

server.on("error", (e) => {
  if (e.code === "EADDRINUSE") {
    console.error(`❌ Port ${PORT} is already in use! Please close the other process.`);
    process.exit(1);
  }
});
