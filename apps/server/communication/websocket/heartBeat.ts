import { getAllConnections } from "../connection/connectionmanager.js";

export function heartBeat() {
    setInterval(() => {
        for (const connection of getAllConnections()) {
            if (connection.isAlive === false) { 
                connection.socket.terminate();
                continue;
            }
            connection.isAlive = false;
            connection.socket.ping();
        }  
    },30000)
}
