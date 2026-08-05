import authService from "../../../modules/auth/authService.js";
import type { packetType } from "../packetTypes.js";

export default function authHandler({ connectionID, packet }: packetType) {
    const payload = packet.payload as { token?: unknown };

    if (typeof payload.token !== "string") {
        console.log("Invalid AUTH packet");
        return;
    }

    authService({ connectionID, token: payload.token });
}