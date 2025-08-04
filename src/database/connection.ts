import { ConfigType } from '@nestjs/config';

import EnvConfiguration from 'src/config/app.config';

export const mongooseDatabaseConnection = (
  config: ConfigType<typeof EnvConfiguration>,
) => {
  const { mongoUri, mongoDb, port } = config.mongo;

  console.log(`Database connected into ${mongoDb} on port ${port}`);

  return {
    uri: mongoUri,
    dbName: mongoDb,
  };
};
