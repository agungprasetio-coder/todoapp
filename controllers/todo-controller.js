import {
  createTodoValidation,
  deleteTodoValidation,
  getTodoValidation,
  updateTodoValidation
} from '../validators/validationRequest.js';

let todoList = [];

class TodoController {
  static createTodo(req, res, next) {
    try {
      createTodoValidation(req.body);
      const { title, status } = req.body;
      const data = {
        id: todoList.length + 1,
        title,
        status: status.toLowerCase()
      };
      todoList.push(data);
      res.send({ data, message: 'CREATE_TODO_SUCCESS' });
    } catch (err) {
      next(err);
    }
  }

  static getAllTodos(req, res, next) {
    try {
      const { status } = req.query;
      getTodoValidation({ status });
      const filteredData = todoList.filter((todo) => status?.toLowerCase() === todo?.status);
      res.send({
        data: status ? filteredData : todoList,
        message: status ? `SUCCESS_SHOWING_TODOS_FILTERED_${status.toUpperCase()}` : 'SUCCESS_SHOWING_ALL_TODOS'
      });
    } catch (err) {
      next(err);
    }
  }

  static updateTodoStatus(req, res, next) {
    try {
      const { id } = req.params;
      const { status } = req.body;
      const newId = Number(id);
      updateTodoValidation({ id: newId, status });

      let data;
      const updateTodoById = todoList.map((todo) => {
        if (todo.id === newId) {
          data = { ...todo, status };
          return data;
        }
        return todo;
      });

      if (!data) {
        throw { status: 404, message: 'CANT_UPDATE_TODO_DATA_NOT_FOUND' };
      }

      todoList = updateTodoById;
      res.send({ data, message: 'UPDATE_TODO_SUCCESS' });
    } catch (err) {
      next(err);
    }
  }

  static deleteTodo(req, res, next) {
    try {
      const { id } = req.params;
      const newId = Number(id);
      deleteTodoValidation({ id: newId });

      let data;
      const deleteTodoById = todoList.filter((todo) => {
        if (todo.id === newId) {
          data = todo;
        }
        return todo.id !== newId;
      });

      if (!data) {
        throw { status: 404, message: 'CANT_DELETE_TODO_DATA_NOT_FOUND' };
      }

      todoList = deleteTodoById;
      res.send({ data, message: 'DELETE_TODO_SUCCESS' });
    } catch (err) {
      next(err);
    }
  }
}

export default TodoController;
