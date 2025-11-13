import express from 'express';
const router = express.Router();

import TodoController from '../controllers/todo-controller.js';

router.post('/', TodoController.createTodo);
router.get('/', TodoController.getAllTodos);
router.patch('/:id', TodoController.updateTodoStatus);
router.delete('/:id', TodoController.deleteTodo);

export default router;
