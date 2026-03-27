import jwt from "jsonwebtoken"
import User from "../models/User.js"

const authMiddleware = async(req, res, next) => {
    try {

        let token
            // get token from headers
            if(req.headers.authorization && 
                req.headers.authorization.startsWith("Bearer"))
                {
                    token = req.headers.authorization.split(" ")[1];
                }
            
            // if no tokrn
            if(!token){
                return res.status(401).json({
                    success: false,
                    message: "not authorized, no token"
                })
            }
            
            // verify token
            const decode = jwt.verify(token, process.env.JWT_SECRET)

            // Get user from db
            const user = await User.findById(decode.id).select("-password")

            if(!user){
                return res.status(401).json({
                    success: false,
                    message: "user is not found",
                })
            }

            // Attach user to req
            req.user = user;
            next();
            return res.status(200).json({
                success: true,
                message: "User is authorised",
                user
            })

           
        }
        catch (error) {
        console.log("JWT ERROR:", error.message);
        return res.status(401).json({
            success: false,
            message: "Not authorized, token failed",
        });
    }
};

export default authMiddleware