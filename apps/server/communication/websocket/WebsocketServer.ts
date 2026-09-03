import WebSocket, { WebSocketServer } from "ws";
import { Server } from "node:http";
import { addConnection, getConnection, removeConnection } from "../connection/connectionmanager.js";
import { packetRouter } from "../packet/packetRouter.js";
import { heartBeat } from "./heartBeat.js";
import { generateAccessToken } from "../../modules/auth/jwt.js";

export default function IntializeWebSocketServer(server: Server) {
    const wss = new WebSocketServer({ server });
    heartBeat();;

    wss.on('connection', (client) => {
        const connectionID = addConnection(client);
        console.log(`client connected ${connectionID}`)

        client.on('message', (message) => {
            try {
                const packet = JSON.parse(message.toString());
                packetRouter({ connectionID, packet });
            } catch (error) {
                console.log("invalid JSON type");
            }
        })

        client.on('pong', () => {
            const connectionValue = getConnection(connectionID)
            if (connectionValue)
                connectionValue.isAlive = true;
        })

        client.on('close', () => {
            removeConnection(connectionID);
            console.log(`Client disconnected: ${connectionID}`);
        })
    })
}