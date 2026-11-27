import express from "express";

const route = express.Router();

route.get('/', (req, res) => {
    res.send('ToDo App Backend is running');
})

export default route;