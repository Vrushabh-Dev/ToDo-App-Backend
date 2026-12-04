import express from "express";

import {
    createTodo,
    getAllTodos,
    getTodoById,
    updateTodo,
    deleteTodo
} from "../controllers/todo.controller.js";

import { validateObjectId } from "../middlewares/validateObjectId.js";

const router = express.Router();

router.post("/add", createTodo);

router.get("/", getAllTodos);

router.get("/:id", validateObjectId, getTodoById);

router.patch("/:id", validateObjectId, updateTodo);

router.delete("/:id", validateObjectId, deleteTodo);

export default router;