import type WebSocket from "ws";
type Connection = {
    id: string;
    socket: WebSocket;
    isAlive : boolean
};
const connectionManager = new Map<string, Connection>();

export function addConnection(socket: WebSocket) {
    const id = crypto.randomUUID();
    connectionManager.set(id, {
        id,
        socket,
        isAlive : true
    })
    return id;
}

export function removeConnection(id: string) {
    return connectionManager.delete(id);
}

export function getConnection(id: string) {
    return connectionManager.get(id);
}

export function getAllConnections() {
    return connectionManager.values();
}

export function getConnectionCount() {
    return connectionManager.size;
}