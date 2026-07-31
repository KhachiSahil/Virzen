import { WebSocketServer } from "ws";
import { Server } from "node:http";
import { addConnection, removeConnection } from "../connection/connectionmanager.js";

export default function IntializeWebSocketServer(server: Server) {
    const wss = new WebSocketServer({ server });
    wss.on('connection', (client) => {

       const id = addConnection(client);
        console.log(`client connected ${id}`)
        
        client.on('message', (message) => {
             console.log(message.toString());
        })

        client.on('close', () => {
            console.log(removeConnection(id));
        })
    })
}