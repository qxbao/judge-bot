import { Migration } from '@mikro-orm/migrations';

export class Migration20250821074201 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`alter table "server" drop column "description";`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table "server" add column "description" varchar(255) not null;`);
  }

}
