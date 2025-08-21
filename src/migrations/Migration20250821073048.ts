import { Migration } from '@mikro-orm/migrations';

export class Migration20250821073048 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table "server" ("id" varchar(255) not null, "name" varchar(255) not null, "description" varchar(255) not null, constraint "server_pkey" primary key ("id"));`);

    this.addSql(`create table "user" ("id" varchar(255) not null, "username" varchar(255) not null, "credit_score" int not null default 100, constraint "user_pkey" primary key ("id"));`);

    this.addSql(`create table "server_users" ("server_id" varchar(255) not null, "user_id" varchar(255) not null, constraint "server_users_pkey" primary key ("server_id", "user_id"));`);

    this.addSql(`alter table "server_users" add constraint "server_users_server_id_foreign" foreign key ("server_id") references "server" ("id") on update cascade on delete cascade;`);
    this.addSql(`alter table "server_users" add constraint "server_users_user_id_foreign" foreign key ("user_id") references "user" ("id") on update cascade on delete cascade;`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table "server_users" drop constraint "server_users_server_id_foreign";`);

    this.addSql(`alter table "server_users" drop constraint "server_users_user_id_foreign";`);

    this.addSql(`drop table if exists "server" cascade;`);

    this.addSql(`drop table if exists "user" cascade;`);

    this.addSql(`drop table if exists "server_users" cascade;`);
  }

}
