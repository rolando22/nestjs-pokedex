import { registerAs } from '@nestjs/config';

export default registerAs('config', () => ({
  // APP
  environment: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT || '3000', 10),
  // DATABASE MONGODB
  mongo: {
    mongoUri: process.env.MONGO_URI || '',
    mongoDb: process.env.MONGO_DB || '',
    port: parseInt(process.env.MONGO_PORT || '27017', 10),
  },
}));
