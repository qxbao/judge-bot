import { EntityRepository } from "@mikro-orm/postgresql";
import { Server } from "../server.entity";

export class ServerRepository extends EntityRepository<Server> {
  addNewServers(servers: { id: string; name: string }[]) {
    const serverEntities = servers.map(({ id, name }) =>
      this.create({
        id,
        name,
      })
    );
    return this.upsertMany(serverEntities);
  }
}
