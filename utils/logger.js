// test/utils/logger.js
const pino = require('pino');

// Modern pino configuration
module.exports = pino({
  level: process.env.LOG_LEVEL || 'info',
  transport: {
    target: 'pino-pretty',
    options: {
      colorize: true
    }
  }
});