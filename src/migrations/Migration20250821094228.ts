import { Migration } from '@mikro-orm/migrations';

export class Migration20250821094228 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`alter table "user" add constraint "user_id_server_id_unique" unique ("id", "server_id");`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table "user" drop constraint "user_id_server_id_unique";`);
  }

}
