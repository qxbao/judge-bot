import { Entity, ManyToOne, PrimaryKey, Property, Unique } from "@mikro-orm/core";
import { UserRepository } from "./repositories/user.repository";
import { Server } from "./server.entity";

@Entity({
  tableName: 'user',
  repository: () => UserRepository
})
@Unique({
  properties: ['id', 'server']
})
export class User {
  @PrimaryKey()
  id!: string;

  @Property({
    nullable: false
  })
  username!: string;

  @Property({ type: 'number', default: 100 })
  creditScore?: number = 100;

  @ManyToOne(() => Server, {
    nullable: false
  })
  server!: Server;
}