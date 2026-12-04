import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

import todoRoutes from "./routes/todo.routes.js";
import { errorHandler } from "./middlewares/error.middleware.js";

// load env variables from .env file
dotenv.config();

// create an instance of express
const app = express();

// middleware
app.use(cors());
app.use(express.json());

app.use("/api/todos", todoRoutes);

// Error handling middleware - always after routes
app.use(errorHandler);

// define a home route

app.get('/', (req, res) => {
    res.status(200).json({ 
        success: true,
        message: 'Welcome to the ToDo App Backend!' 
    });
})

// server port 
const PORT = process.env.PORT || 5000;

// start the server
const startServer = async () => {
    try{
        await connectDB();

        app.listen(PORT, () =>{
          console.log(`Server running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();