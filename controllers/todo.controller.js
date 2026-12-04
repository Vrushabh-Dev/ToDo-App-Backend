import Todo from "../models/todo.model.js";
import { asyncHandler } from "../middlewares/asyncHandler.js";

export const createTodo = asyncHandler(async (req, res) => {
    const { title, description } = req.body;

    if (!title || title.trim() === "") {
        return res.status(400).json({
            success: false,
            message: "Title is required",
        });
    }

    const todo = await Todo.create({
        title,
        description,
    });

    return res.status(201).json({
        success: true,
        message: "Todo created successfully",
        data: todo,
    });
});
// Get all Todos API

export const getAllTodos = asyncHandler(async (req, res) => {
    const todos = await Todo.find();

    return res.status(200).json({
        success: true,
        message: todos.length
            ? "Todos fetched successfully"
            : "No todos found",
        totalTodos: todos.length,
        data: todos,
    });
});


// Get single todo API

export const getTodoById = asyncHandler(async (req, res) => {
    const { id } = req.params;

    const todo = await Todo.findById(id);

    if (!todo) {
        return res.status(404).json({
            success: false,
            message: "Todo not found",
        });
    }

    return res.status(200).json({
        success: true,
        message: "Todo fetched successfully",
        data: todo,
    });
});

// Update Todo
export const updateTodo = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { title, description, isCompleted } = req.body;

    if (
        title === undefined &&
        description === undefined &&
        isCompleted === undefined
    ) {
        return res.status(400).json({
            success: false,
            message: "At least one field is required to update",
        });
    }

    if (
        title !== undefined &&
        (typeof title !== "string" || title.trim() === "")
    ) {
        return res.status(400).json({
            success: false,
            message: "Title must be a non-empty string",
        });
    }

    if (
        description !== undefined &&
        typeof description !== "string"
    ) {
        return res.status(400).json({
            success: false,
            message: "Description must be a string",
        });
    }

    if (
        isCompleted !== undefined &&
        typeof isCompleted !== "boolean"
    ) {
        return res.status(400).json({
            success: false,
            message: "isCompleted must be a boolean",
        });
    }

    const updatedTodo = await Todo.findByIdAndUpdate(
        id,
        {
            $set: {
                ...(title !== undefined && { title: title.trim() }),
                ...(description !== undefined && { description }),
                ...(isCompleted !== undefined && { isCompleted }),
            },
        },
        {
            new: true,
            runValidators: true,
        }
    );

    if (!updatedTodo) {
        return res.status(404).json({
            success: false,
            message: "Todo not found",
        });
    }

    return res.status(200).json({
        success: true,
        message: "Todo updated successfully",
        data: updatedTodo,
    });
});


// Delete Todo API

export const deleteTodo = asyncHandler(async (req, res) => {
    const { id } = req.params;

    const deletedTodo = await Todo.findByIdAndDelete(id);

    if (!deletedTodo) {
        return res.status(404).json({
            success: false,
            message: "Todo not found",
        });
    }

    return res.status(200).json({
        success: true,
        message: "Todo deleted successfully",
        data: deletedTodo,
    });
});