import Todo from "../models/todo.model.js";
import mongoose from "mongoose";

//Create TODO- POST API
export const createTodo = async (req, res) => {
        const { title, description } = req.body;

        //validation
        if ( !title || title.trim() === "" ) {
            return res.status(400).json({
                success: false,
                message: "Title is required",
            });
        }

        const todo = await Todo.create({
            title,
            description,
        })

        return res.status(201).json({
            success: true,
            message: "Todo created successfully",
            todo,
        });
    }
