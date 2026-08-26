import { setIsAuthenticated } from "../../communication/connection/connectionmanager.js"
import { verifyAccessToken } from "./jwt.js"

interface authServiceType {
    token : string
}
export default function authService({token}: authServiceType){
    const response = verifyAccessToken(token);
    if(!response)
        return null;
    return response
        
}
