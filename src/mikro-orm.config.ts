import { Migrator } from '@mikro-orm/migrations';
import { defineConfig, Options, PostgreSqlDriver } from '@mikro-orm/postgresql';
import { configDotenv } from "dotenv";
import * as path from 'path';
import { Server } from './entities/server.entity';
import { User } from './entities/user.entity';

configDotenv();

const config: Options = defineConfig({
  entities: [Server, User],
  dbName: 'judge_bot',
  driver: PostgreSqlDriver,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  migrations: {
    path: path.join(__dirname, 'migrations'),
  },
  extensions: [Migrator]
});


export default config;