export const EnvConfiguration = () => ({
  environment: process.env.NODE_ENV || 'dev',
  MONGO_DB: process.env.MONGO_DB || 'mongodb://localhost:27017/nest-pokemon',
  PORT: process.env.PORT || 3000,
  DEFAULT_LIMIT: process.env.DEFAULT_LIMIT || 15,
});
