import mongoose from "mongoose";
const connectDb = async()=>{
    try{
            const MONGODB_URL = process.env.MONGODB_URL;
         if(!MONGODB_URL){
            throw new Error("MONGODB_URL is missing from .env")
           }
        const connection = await  mongoose.connect(
            process.env.MONGODB_URL as string
        );
        console.log(`MongoDB connected ${connection.connection.host}`);
    }
    catch(err){
        console.error("MongoDb connection failed:",err);
        process.exit(1);
    }
}

export default connectDb;