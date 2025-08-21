import { config } from "dotenv";
config();

import { Client, Events, GatewayIntentBits } from "discord.js";
import { Server } from "./entities/server.entity";
import Database from "./utils/database";
import logger from "./utils/logger";
import { ServerRepository } from "./entities/repositories/server.repository";
import { User } from "./entities/user.entity";
import { UserRepository } from "./entities/repositories/user.repository";
import { addToServerEventHandler } from "./events/addToServer";

const client = new Client({
  intents: [
    GatewayIntentBits.GuildModeration,
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers,
  ],
});

client.on(Events.ClientReady, async (client) => {
  const db = await Database.getInstance();
  logger.info(`Judge Bot is ready with ID [${client.user.id}]`);
  const guilds = (await client.guilds.fetch()).map((guild) => ({
    id: guild.id,
    name: guild.name,
  }));
  const em = db.getEntityManager();
  const serverRepo: ServerRepository = em.getRepository(Server);
  const servers = await serverRepo.addNewServers(guilds);
  em.persist(servers);
  const userRepo: UserRepository = em.getRepository(User);
  const users = []
  for (const server of servers) {
    const guild = await client.guilds.fetch(server.id);
    const members = (await guild.members.fetch()).map((member) => {
      return {
        id: member.id,
        username: member.user.username,
        server,
      };
    });
    users.push(...(await userRepo.addNewUsers(members)));
  }
  em.persist(users)
  await em.flush();
});

client.on(Events.MessageCreate, (message) => {
  logger.info(`Message received: ${message.content}`);
});

client.on(Events.GuildCreate, addToServerEventHandler);

void client.login(process.env.BOT_TOKEN);
