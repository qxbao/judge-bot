import { MikroORM, SqlEntityManager } from "@mikro-orm/postgresql";
import { getLogger } from "./logger";
import config from "@/mikro-orm.config";

class Database {
  private static readonly logger = getLogger('Database');
  private static instance?: Database;
  private orm!: MikroORM;

  private constructor() {}

  private async init() {
    this.orm = await MikroORM.init(config);
    if (await this.orm.getMigrator().checkMigrationNeeded()) {
      await this.orm.getMigrator().createMigration();
      await this.orm.getMigrator().up();
    }
  }

  public static async getInstance(): Promise<Database> {
    if (!this.instance) {
      this.instance = new Database();
      await this.instance.init();
      this.logger.info('Database connection established');
    }
    return this.instance;
  }

  public getEntityManager(): SqlEntityManager {
    return this.orm.em.fork();
  }

  public static async close(): Promise<void> {
    if (this.instance?.orm) {
      await this.instance.orm.close(true);
      this.logger.info('Database connection closed');
      this.instance = undefined;
    }
  }
}

export default Database;