import { getConnection } from "../../connection/connectionmanager.js";

export function sendPacket(id :string, type : string , packet : object){
    const connection = getConnection(id);
    if(!connection)
        return;
    connection.socket.send(JSON.stringify({
        type,
        packet
    }))
}