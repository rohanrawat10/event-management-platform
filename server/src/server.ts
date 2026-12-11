import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import connectDb from "./config/db.js";
import authRoutes from "./routes/auth.routes.js";
import eventRoutes from "./routes/event.routes.js";
dotenv.config();

const app = express();

//middleware

app.use(express.json());
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}));

app.use(cookieParser());


app.use("/api/auth",authRoutes);
app.use("/api/events",eventRoutes)


//Server

const startServer = async()=>{
    await  connectDb();

const PORT = process.env.PORT || 8000;
app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`)
});
};

startServer();