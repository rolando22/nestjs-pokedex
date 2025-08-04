import { Global, Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { mongooseDatabaseConnection } from './connection';
import EnvConfiguration from 'src/config/app.config';

@Global()
@Module({
  imports: [
    MongooseModule.forRootAsync({
      useFactory: mongooseDatabaseConnection,
      inject: [EnvConfiguration.KEY],
    }),
  ],
  exports: [MongooseModule],
})
export class DatabaseModule {}
