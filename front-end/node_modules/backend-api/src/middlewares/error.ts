import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { logger } from '../utils/logger';
import { config } from '../config/env';

// Custom error classes
export class AppError extends Error {
  public statusCode: number;
  public isOperational: boolean;
  public code?: string;

  constructor(message: string, statusCode: number = 500, isOperational: boolean = true, code?: string) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    this.code = code;

    Error.captureStackTrace(this, this.constructor);
  }
}

export class ValidationError extends AppError {
  constructor(message: string, errors?: any[]) {
    super(message, 400, true, 'VALIDATION_ERROR');
    this.errors = errors;
  }
  errors?: any[];
}

export class AuthenticationError extends AppError {
  constructor(message: string = 'Authentication required') {
    super(message, 401, true, 'AUTHENTICATION_ERROR');
  }
}

export class AuthorizationError extends AppError {
  constructor(message: string = 'Insufficient permissions') {
    super(message, 403, true, 'AUTHORIZATION_ERROR');
  }
}

export class NotFoundError extends AppError {
  constructor(message: string = 'Resource not found') {
    super(message, 404, true, 'NOT_FOUND_ERROR');
  }
}

export class ConflictError extends AppError {
  constructor(message: string = 'Resource conflict') {
    super(message, 409, true, 'CONFLICT_ERROR');
  }
}

export class RateLimitError extends AppError {
  constructor(message: string = 'Too many requests') {
    super(message, 429, true, 'RATE_LIMIT_ERROR');
  }
}

// Error response interface
interface ErrorResponse {
  message: string;
  code?: string;
  errors?: any[];
  stack?: string;
  timestamp: string;
  path: string;
  method: string;
}

// Format error response
const formatErrorResponse = (error: any, req: Request): ErrorResponse => {
  const response: ErrorResponse = {
    message: error.message || 'Internal server error',
    timestamp: new Date().toISOString(),
    path: req.path,
    method: req.method,
  };

  if (error.code) {
    response.code = error.code;
  }

  if (error.errors) {
    response.errors = error.errors;
  }

  // Include stack trace only in development
  if (config.NODE_ENV === 'development' && error.stack) {
    response.stack = error.stack;
  }

  return response;
};

// Main error handler
export const errorHandler = (
  error: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  let statusCode = 500;
  let message = 'Internal server error';
  let isOperational = true;

  // Log the error
  logger.error('Error occurred:', {
    error: error.message,
    stack: error.stack,
    url: req.url,
    method: req.method,
    ip: req.ip,
    userAgent: req.get('User-Agent'),
  });

  // Handle different error types
  if (error instanceof AppError) {
    statusCode = error.statusCode;
    message = error.message;
    isOperational = error.isOperational;
  } else if (error instanceof ZodError) {
    statusCode = 400;
    message = 'Validation error';
    isOperational = true;
    error.code = 'VALIDATION_ERROR';
    error.errors = error.errors.map(err => ({
      field: err.path.join('.'),
      message: err.message,
      code: err.code,
    }));
  } else if (error.name === 'CastError') {
    statusCode = 400;
    message = 'Invalid ID format';
    isOperational = true;
    error.code = 'CAST_ERROR';
  } else if (error.name === 'ValidationError') {
    statusCode = 400;
    message = 'Validation error';
    isOperational = true;
    error.code = 'MONGOOSE_VALIDATION_ERROR';
    error.errors = Object.values(error.errors).map((err: any) => ({
      field: err.path,
      message: err.message,
      value: err.value,
    }));
  } else if (error.code === 11000) {
    statusCode = 409;
    message = 'Duplicate field value';
    isOperational = true;
    error.code = 'DUPLICATE_KEY_ERROR';
    
    // Extract field name from error
    const field = Object.keys(error.keyValue)[0];
    error.errors = [{ field, message: `${field} already exists` }];
  } else if (error.name === 'JsonWebTokenError') {
    statusCode = 401;
    message = 'Invalid token';
    isOperational = true;
    error.code = 'JWT_ERROR';
  } else if (error.name === 'TokenExpiredError') {
    statusCode = 401;
    message = 'Token expired';
    isOperational = true;
    error.code = 'JWT_EXPIRED';
  } else if (error.name === 'MongoError') {
    statusCode = 500;
    message = 'Database error';
    isOperational = false;
    error.code = 'MONGO_ERROR';
  }

  // Security: Don't leak internal errors in production
  if (!isOperational && config.NODE_ENV === 'production') {
    message = 'Internal server error';
  }

  // Format response
  const errorResponse = formatErrorResponse(error, req);

  // Send response
  res.status(statusCode).json(errorResponse);

  // Log operational errors for monitoring
  if (!isOperational) {
    logger.error('Non-operational error:', {
      error: error.message,
      stack: error.stack,
      statusCode,
      url: req.url,
    });
  }
};

// Not found handler
export const notFoundHandler = (req: Request, res: Response) => {
  const error = new NotFoundError(`Route ${req.originalUrl} not found`);
  
  logger.warn('Route not found:', {
    url: req.originalUrl,
    method: req.method,
    ip: req.ip,
  });

  res.status(404).json(formatErrorResponse(error, req));
};

// Async error wrapper
export const asyncHandler = (fn: Function) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

// Security error handler
export const securityErrorHandler = (
  error: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  logger.security('Security error detected:', {
    error: error.message,
    url: req.url,
    method: req.method,
    ip: req.ip,
    userAgent: req.get('User-Agent'),
  });

  // Don't expose security error details
  const securityError = new AppError('Security violation', 403, true, 'SECURITY_ERROR');
  
  res.status(403).json(formatErrorResponse(securityError, req));
};
