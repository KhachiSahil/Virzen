import jwt  from "jsonwebtoken";
const secret = process.env.JSON_WEB_TOKEN || "sahil";

export function generateAccessToken(userId : string){
    if(!userId)
        return
    const generateToken = jwt.sign({userId},secret,{expiresIn : "10min"})
    return generateToken;
}

export function verifyAccessToken(token: string) {
    try {
        return jwt.verify(token, secret);
    } catch {
        return null;
    }
}