import express from "express";
import {createTodo} from "../controllers/todo.controller.js";

const route = express.Router();
// Create TODO
route.post('/add', createTodo);



export default route;