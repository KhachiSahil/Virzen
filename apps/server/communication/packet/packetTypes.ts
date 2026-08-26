
export interface packetType {
    connectionID: string
    packet: {
        type: string
        payload: object
    }
}

export interface authPacketType {
    connectionID : string
    packet : {
        type : string,
        payload : {
            token : string
        }
    }
}
export interface senderPacketTypes {
    type : string
    payload : {
        message : string
    }
}