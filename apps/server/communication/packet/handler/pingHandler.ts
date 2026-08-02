import type { packetType } from "../packetTypes.js";

export function pingHandler({connectionID, packet} : packetType){
    console.log("ping recieved sucessfully");
}