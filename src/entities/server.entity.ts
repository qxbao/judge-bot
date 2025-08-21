import { Collection, Entity, OneToMany, PrimaryKey, Property } from "@mikro-orm/core";
import { ServerRepository } from "./repositories/server.repository";
import { User } from "./user.entity";

@Entity({
  tableName: "server",
  repository: () => ServerRepository
})
export class Server {
  @PrimaryKey()
  id!: string;

  @Property()
  name!: string;

  @OneToMany(() => User, user => user.server)
  users = new Collection<User>(this);
}