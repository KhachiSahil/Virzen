import authHandler from "./handler/authHandler.js";
import { pingHandler } from "./handler/pingHandler.js";
import type { packetType } from "./packetTypes.js";

export function packetRouter({connectionID, packet}: packetType) {
    switch (packet.type) {
        case "PING":
            pingHandler({connectionID, packet});
            break;
        case "AUTH":
            authHandler({connectionID, packet});
            break;
        default:
            console.log("unknown packet type");
            break;
    }

}