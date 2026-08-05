import type WebSocket from "ws";
type Connection = {
    id: string;
    socket: WebSocket;
    isAlive : boolean
    isAuthenticated  : boolean
    userId  :string | null
};
const connectionManager = new Map<string, Connection>();

export function addConnection(socket: WebSocket) {
    const id = crypto.randomUUID();
    connectionManager.set(id, {
        id,
        socket,
        isAlive : true,
        //Authentication variables:
        isAuthenticated : false,
        userId : null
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

export function setIsAuthenticated(id : string, userId : string){
    const connection = getConnection(id);
    if(connection){
        connection.userId = userId
        return connection.isAuthenticated = true;
    }
    return false;
}