import authService from "../../../modules/auth/authService.js";
import { setIsAuthenticated } from "../../connection/connectionmanager.js";
import type { packetType } from "../packetTypes.js";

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
        console.log("Authentication failed");
        return;
    }

    const userId = (authResult as { userId: string }).userId;

    setIsAuthenticated(connectionID, userId);

    console.log(`Connection ${connectionID} authenticated as ${userId}`);
}