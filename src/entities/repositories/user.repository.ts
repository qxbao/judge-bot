import { EntityRepository } from "@mikro-orm/postgresql";
import { User } from "../user.entity";
import { Server } from "../server.entity";

export class UserRepository extends EntityRepository<User> {
  addNewUsers(users: { id: string; username: string; server: Server }[]) {
    const userEntities = users.map(({ id, username, server }) =>
      this.create({
        id,
        username,
        server,
      })
    );
    return this.upsertMany(userEntities);
  }
}
