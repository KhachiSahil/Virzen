import authService from "../../../modules/auth/authService.js";
import { addPlayer } from "../../../modules/world/worldManager.js";
import { setIsAuthenticated } from "../../connection/connectionmanager.js";
import type { packetType } from "../packetTypes.js";
import { sendPacket } from "../sender/sendPacket.js";

export default function authHandler({ connectionID, packet }: packetType) {
    const payload = packet.payload as { token?: unknown };

    if (typeof payload.token !== "string") {
        console.log("Invalid AUTH packet");
        return;
    }

    const authResult = authService({
        token: payload.token
    });

    if (!authResult) {
        sendPacket(connectionID,"AUTH_RESULT",{"result": "failure"})
        return;
    }

    const userId = (authResult as { userId: string }).userId;

    const res = setIsAuthenticated(connectionID, userId);
    if(res){
        addPlayer(userId);
        sendPacket(connectionID,"AUTH_RESULT",{"result": "success"})
    }

    console.log(`Connection ${connectionID} authenticated as ${userId}`);
}