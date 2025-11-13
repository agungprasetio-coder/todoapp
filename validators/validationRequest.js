import Joi from 'joi';

const createTodoValidation = (payload) => {
  const validStatus = ['pending', 'done'];
  const schema = Joi.object({
    title: Joi.string().alphanum().required(),
    status: Joi.string()
      .lowercase()
      .valid(...validStatus)
      .required()
  });
  const { error } = schema.validate(payload);
  if (error) {
    throw { status: 400, message: error.message };
  }
};

const getTodoValidation = (payload) => {
  const validStatus = ['pending', 'done'];
  const schema = Joi.object({
    status: Joi.string()
      .lowercase()
      .valid(...validStatus)
      .optional()
  });
  const { error } = schema.validate(payload);
  if (error) {
    throw { status: 400, message: error.message };
  }
};

const updateTodoValidation = (payload) => {
  const validStatus = ['pending', 'done'];
  const schema = Joi.object({
    id: Joi.number().required(),
    status: Joi.string()
      .lowercase()
      .valid(...validStatus)
      .required()
  });
  const { error } = schema.validate(payload);
  if (error) {
    throw { status: 400, message: error.message };
  }
};

const deleteTodoValidation = (payload) => {
  const schema = Joi.object({
    id: Joi.number().required()
  });
  const { error } = schema.validate(payload);
  if (error) {
    throw { status: 400, message: error.message };
  }
};

export { createTodoValidation, getTodoValidation, updateTodoValidation, deleteTodoValidation };
