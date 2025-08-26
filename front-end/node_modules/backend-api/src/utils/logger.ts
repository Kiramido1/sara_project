import { config } from '../config/env';

interface LogLevel {
  error: 0;
  warn: 1;
  info: 2;
  debug: 3;
}

const LOG_LEVELS: LogLevel = {
  error: 0,
  warn: 1,
  info: 2,
  debug: 3,
};

const currentLogLevel = LOG_LEVELS[config.LOG_LEVEL as keyof LogLevel] || LOG_LEVELS.info;

class Logger {
  private context: string;

  constructor(context: string) {
    this.context = context;
  }

  private formatMessage(level: string, message: string, data?: any): string {
    const timestamp = new Date().toISOString();
    const context = `[${this.context}]`;
    const levelTag = `[${level.toUpperCase()}]`;
    
    let formattedMessage = `${timestamp} ${levelTag} ${context} ${message}`;
    
    if (data) {
      if (typeof data === 'object') {
        formattedMessage += ` ${JSON.stringify(data, null, 2)}`;
      } else {
        formattedMessage += ` ${data}`;
      }
    }
    
    return formattedMessage;
  }

  private shouldLog(level: keyof LogLevel): boolean {
    return LOG_LEVELS[level] <= currentLogLevel;
  }

  error(message: string, data?: any): void {
    if (this.shouldLog('error')) {
      console.error(this.formatMessage('error', message, data));
    }
  }

  warn(message: string, data?: any): void {
    if (this.shouldLog('warn')) {
      console.warn(this.formatMessage('warn', message, data));
    }
  }

  info(message: string, data?: any): void {
    if (this.shouldLog('info')) {
      console.info(this.formatMessage('info', message, data));
    }
  }

  debug(message: string, data?: any): void {
    if (this.shouldLog('debug')) {
      console.debug(this.formatMessage('debug', message, data));
    }
  }

  // Specialized logging methods
  request(method: string, url: string, statusCode: number, duration: number): void {
    const level = statusCode >= 400 ? 'warn' : 'info';
    const message = `${method} ${url} - ${statusCode} (${duration}ms)`;
    this[level](message);
  }

  database(operation: string, collection: string, duration: number): void {
    this.debug(`DB ${operation} on ${collection} (${duration}ms)`);
  }

  security(event: string, details?: any): void {
    this.warn(`SECURITY: ${event}`, details);
  }

  performance(operation: string, duration: number): void {
    if (duration > 1000) {
      this.warn(`SLOW OPERATION: ${operation} took ${duration}ms`);
    } else {
      this.debug(`PERFORMANCE: ${operation} took ${duration}ms`);
    }
  }
}

export const createLogger = (context: string): Logger => {
  return new Logger(context);
};

// Global logger instance
export const logger = createLogger('app');


