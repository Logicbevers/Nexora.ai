import pino from 'pino';

const logger = pino({
    level: process.env.LOG_LEVEL || 'info',
    browser: {
        asObject: true,
    },
    formatters: {
        level: (label) => {
            return { level: label };
        },
    },
});

export default logger;

// Helper functions for structured logging
export const logRequest = (method: string, url: string, userId?: string) => {
    logger.info({
        type: 'request',
        method,
        url,
        userId,
        timestamp: new Date().toISOString(),
    });
};

export const logResponse = (method: string, url: string, status: number, duration: number) => {
    logger.info({
        type: 'response',
        method,
        url,
        status,
        duration,
        timestamp: new Date().toISOString(),
    });
};

export const logError = (error: Error, context?: Record<string, any>) => {
    logger.error({
        type: 'error',
        message: error.message,
        stack: error.stack,
        ...context,
        timestamp: new Date().toISOString(),
    });
};

export const logPerformance = (operation: string, duration: number, metadata?: Record<string, any>) => {
    logger.info({
        type: 'performance',
        operation,
        duration,
        ...metadata,
        timestamp: new Date().toISOString(),
    });
};
