
export interface packetType {
    connectionID: string
    packet: {
        type: string
        payload: object
    }
}