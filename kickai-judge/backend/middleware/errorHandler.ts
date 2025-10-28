// Error handling middleware for KickAI Judge backend

import { Request, Response, NextFunction } from 'express';
import { ValidationError } from '../../lib/validation';
import { ERROR_CODES, ERROR_MESSAGES } from '../../lib/constants';

export interface ApiError extends Error {
  statusCode?: number;
  code?: string;
  field?: string;
}

export class HttpError extends Error implements ApiError {
  constructor(
    message: string,
    public statusCode: number = 500,
    public code: string = ERROR_CODES.INTERNAL_SERVER_ERROR
  ) {
    super(message);
    this.name = 'HttpError';
  }
}

export function errorHandler(
  error: ApiError,
  req: Request,
  res: Response,
  next: NextFunction
): void {
  // Log error for debugging
  console.error('Error occurred:', {
    message: error.message,
    stack: error.stack,
    url: req.url,
    method: req.method,
    timestamp: new Date().toISOString()
  });

  // Determine status code and error code
  let statusCode = 500;
  let errorCode: string = ERROR_CODES.INTERNAL_SERVER_ERROR;
  let message = error.message;

  if (error instanceof ValidationError) {
    statusCode = 400;
    errorCode = error.code;
  } else if (error instanceof HttpError) {
    statusCode = error.statusCode;
    errorCode = error.code;
  } else if (error.name === 'UnauthorizedError') {
    statusCode = 401;
    errorCode = ERROR_CODES.UNAUTHORIZED;
  } else if (error.name === 'ForbiddenError') {
    statusCode = 403;
    errorCode = ERROR_CODES.FORBIDDEN;
  } else if (error.name === 'NotFoundError') {
    statusCode = 404;
    errorCode = 'NOT_FOUND';
  }

  // Get localized error message
  const language = req.headers['accept-language']?.includes('en') ? 'en' : 'uk';
  const localizedMessage = (ERROR_MESSAGES[language] as any)?.[errorCode] || message;

  // Send error response
  res.status(statusCode).json({
    success: false,
    error: {
      code: errorCode,
      message: localizedMessage,
      field: (error as ValidationError).field,
      timestamp: new Date().toISOString()
    },
    ...(process.env.NODE_ENV === 'development' && {
      debug: {
        originalMessage: message,
        stack: error.stack
      }
    })
  });
}

export function notFoundHandler(req: Request, res: Response): void {
  const language = req.headers['accept-language']?.includes('en') ? 'en' : 'uk';
  
  res.status(404).json({
    success: false,
    error: {
      code: 'NOT_FOUND',
      message: language === 'en' 
        ? `Route ${req.method} ${req.path} not found`
        : `Маршрут ${req.method} ${req.path} не знайдено`,
      timestamp: new Date().toISOString()
    }
  });
}

// Async error wrapper
export function asyncHandler(
  fn: (req: Request, res: Response, next: NextFunction) => Promise<any>
) {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

// Custom error classes
export class NotFoundError extends HttpError {
  constructor(message: string = 'Resource not found') {
    super(message, 404, 'NOT_FOUND');
  }
}

export class UnauthorizedError extends HttpError {
  constructor(message: string = 'Unauthorized') {
    super(message, 401, ERROR_CODES.UNAUTHORIZED);
  }
}

export class ForbiddenError extends HttpError {
  constructor(message: string = 'Forbidden') {
    super(message, 403, ERROR_CODES.FORBIDDEN);
  }
}

export class BadRequestError extends HttpError {
  constructor(message: string = 'Bad request') {
    super(message, 400, ERROR_CODES.INVALID_INPUT);
  }
}