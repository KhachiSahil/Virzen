import dotenv from "dotenv";
import http from "http";

import app from "./app.js";
import IntializeWebSocketServer from "../communication/websocket/WebsocketServer.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

const server = http.createServer(app);
IntializeWebSocketServer(server);

server.listen(PORT, () => {
  console.log(` Server running on port ${PORT}`);
});