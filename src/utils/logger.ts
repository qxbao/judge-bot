import * as winston from 'winston';
import * as path from 'path';

const logPath = path.join(__dirname, '..', 'logs');

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    new winston.transports.File({
      filename: 'error.log',
      level: 'error',
      dirname: logPath,
    }),
    new winston.transports.File({
      filename: 'combined.log',
      dirname: logPath,
    })
  ]
});

const loggingFormat = winston.format.printf(({ level, message, label, timestamp }) => {
  return `${new Date(timestamp as string).toLocaleTimeString("en-us")} >> (${(label as string | undefined) ?? "General"}) ${level.toUpperCase()}: ${message as string}`;
});

if (process.env.NODE_ENV !== 'production') {
  logger.add(new winston.transports.Console({
    format: winston.format.combine(
      loggingFormat
    ),
    stderrLevels: ['error'],
    eol: '\n'
  }));
}

export const getLogger = (labelName: string) => {
  return logger.child({ label: labelName });
}

export default logger; 
