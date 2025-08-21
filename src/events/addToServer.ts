import { ServerRepository } from "@/entities/repositories/server.repository";
import { Server } from "@/entities/server.entity";
import Database from "@/utils/database";
import logger from "@/utils/logger";
import { Guild } from "discord.js";

export async function addToServerEventHandler(guild: Guild) {
  logger.info(`Joined new server: ${guild.name} (${guild.id})`);
  const db: Database = await Database.getInstance();
  const em = db.getEntityManager();
  const serverRepo: ServerRepository = em.getRepository(Server);
  const existingServer = await serverRepo.findOne({ id: guild.id });
  if (!existingServer) {
    const newServer = serverRepo.create({
      id: guild.id,
      name: guild.name,
    });
    await em.persistAndFlush(newServer);
  }
  for (const channel of guild.channels.cache.values()) {
    if (channel.isSendable()) {
      channel.send(`Hey ${guild.name}!\nThe judge is here, be careful! 👩‍⚖️`);
      return;
    }
  }
}