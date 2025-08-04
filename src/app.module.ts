import { join } from 'path';
import { Module } from '@nestjs/common';
import { ServeStaticModule } from '@nestjs/serve-static';
import { ConfigModule } from '@nestjs/config';

import { CommonModule } from '@common/common.module';
import { DatabaseModule } from './database/database.module';
import { PokemonModule } from '@pokemon/pokemon.module';
import { SeedModule } from '@seed/seed.module';

import EnvConfiguration from './config/app.config';
import { appValidationSchema } from './config/app.schema';

@Module({
  imports: [
    ConfigModule.forRoot({
      load: [EnvConfiguration],
      isGlobal: true,
      validationSchema: appValidationSchema,
    }),
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'public'),
    }),
    DatabaseModule,
    CommonModule,
    PokemonModule,
    SeedModule,
  ],
})
export class AppModule {}
