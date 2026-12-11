import jwt from "jsonwebtoken";
const generateToken= (organization:string):string=>{
    const secret = process.env.JWT_SECRET;

    if(!secret){
        throw new Error("JWT_SECRET is missing from enviroment variables")
    }

    return jwt.sign(
        {organization},
        secret,
        {expiresIn:"7d"}
    );
};

export default generateToken;