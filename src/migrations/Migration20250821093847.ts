import { Migration } from '@mikro-orm/migrations';

export class Migration20250821093847 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`drop table if exists "server_users" cascade;`);

    this.addSql(`alter table "user" add column "server_id" varchar(255) not null;`);
    this.addSql(`alter table "user" add constraint "user_server_id_foreign" foreign key ("server_id") references "server" ("id") on update cascade;`);
  }

  override async down(): Promise<void> {
    this.addSql(`create table "server_users" ("server_id" varchar(255) not null, "user_id" varchar(255) not null, constraint "server_users_pkey" primary key ("server_id", "user_id"));`);

    this.addSql(`alter table "server_users" add constraint "server_users_server_id_foreign" foreign key ("server_id") references "server" ("id") on update cascade on delete cascade;`);
    this.addSql(`alter table "server_users" add constraint "server_users_user_id_foreign" foreign key ("user_id") references "user" ("id") on update cascade on delete cascade;`);

    this.addSql(`alter table "user" drop constraint "user_server_id_foreign";`);

    this.addSql(`alter table "user" drop column "server_id";`);
  }

}
