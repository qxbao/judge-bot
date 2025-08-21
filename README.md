# Discord Bot - The Judge
A Discord bot that judges users based on their behavior and integrates seamlessly with N8N workflows.

## Requirements

- Node.js (LTS recommended)
- pnpm
- Discord bot token
- PostgreSQL database

## Installation

1. **Clone the repository**
  ```powershell
  git clone https://github.com/qxbao/judge-bot.git
  cd judge-bot
  ```
2. **Enable pnpm** (if not already installed)
  ```powershell
  npm install -g corepack
  corepack enable pnpm
```

3. **Install dependencies**
```powershell
  pnpm install
```

4. **Configure environment variables**

Create a `.env` file in the root directory
```env
  BOT_TOKEN=your_discord_bot_token
  DB_USER=your_postgresql_username
  DB_PASSWORD=your_postgresql_password
  DB_HOST=your_postgresql_host
  DB_PORT=5432
  DB_NAME=your_database_name
```

## Usage

**Development mode:**
```powershell
pnpm run dev
```

**Production mode:**
```powershell
pnpm build
pnpm start
```