import * as Joi from 'joi';

export const appValidationSchema = Joi.object({
  // APP
  ENVIRONMENT: Joi.string()
    .valid('development', 'production', 'test')
    .default('development'),
  PORT: Joi.number().default(3000),
  // DATABASE MONGODB
  MONGO_URI: Joi.string().uri().required(),
  MONGO_DB: Joi.string().required(),
  MONGO_PORT: Joi.number().default(27017),
});
