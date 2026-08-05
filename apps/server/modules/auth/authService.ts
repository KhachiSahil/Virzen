import { setIsAuthenticated } from "../../communication/connection/connectionmanager.js"

interface authServiceType {
    connectionID : string,
    token : string
}
export default function authService({connectionID,token}: authServiceType){
    //jwt logic here
    console.log(setIsAuthenticated(connectionID,"sahil"))
}
