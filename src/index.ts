import express, { Express } from "express";
import { config } from "dotenv";
import cors from "cors";
import { connectDB } from "./utils/db";
import routes from "./routes";
import { errorHandler } from "./middlewares/errorHandler";

const app: Express = express();
config();
const port = process.env.PORT || 8000 ;

connectDB();

app.use(cors({
    origin: process.env.HOST_URI || "*",
}));
app.use(express.json());

app.use("/api", routes);

// Global Error Handler Middleware
app.use(errorHandler);

app.listen(port, ()=>{
    console.log(`Running on ${port} Port`);
});