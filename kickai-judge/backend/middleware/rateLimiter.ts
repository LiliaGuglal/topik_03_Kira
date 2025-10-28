// Rate limiting middleware for KickAI Judge backend

import { Request, Response, NextFunction } from 'express';
import { API } from '../../lib/constants';

interface RateLimitInfo {
  count: number;
  resetTime: number;
  blocked: boolean;
}

// In-memory store for rate limiting (in production, use Redis)
const rateLimitStore = new Map<string, RateLimitInfo>();

// Cleanup old entries every 5 minutes
setInterval(() => {
  const now = Date.now();
  for (const [key, info] of rateLimitStore.entries()) {
    if (now > info.resetTime) {
      rateLimitStore.delete(key);
    }
  }
}, 5 * 60 * 1000);

export function rateLimiter(req: Request, res: Response, next: NextFunction): void | Response {
  const ip = getClientIP(req);
  const now = Date.now();
  const windowMs = 60 * 1000; // 1 minute window
  const maxRequests = API.RATE_LIMIT.REQUESTS_PER_MINUTE;

  // Get or create rate limit info for this IP
  let rateLimitInfo = rateLimitStore.get(ip);
  
  if (!rateLimitInfo || now > rateLimitInfo.resetTime) {
    // Reset or create new rate limit info
    rateLimitInfo = {
      count: 0,
      resetTime: now + windowMs,
      blocked: false
    };
  }

  // Increment request count
  rateLimitInfo.count++;
  rateLimitStore.set(ip, rateLimitInfo);

  // Check if rate limit exceeded
  if (rateLimitInfo.count > maxRequests) {
    rateLimitInfo.blocked = true;
    
    // Log rate limit violation
    console.warn(`🚫 Rate limit exceeded for IP ${ip}: ${rateLimitInfo.count} requests/minute`);
    
    // Calculate time until reset
    const resetTimeSeconds = Math.ceil((rateLimitInfo.resetTime - now) / 1000);
    
    // Set rate limit headers
    res.set({
      'X-RateLimit-Limit': maxRequests.toString(),
      'X-RateLimit-Remaining': '0',
      'X-RateLimit-Reset': rateLimitInfo.resetTime.toString(),
      'Retry-After': resetTimeSeconds.toString()
    });

    return res.status(429).json({
      success: false,
      error: {
        code: 'RATE_LIMIT_EXCEEDED',
        message: 'Too many requests. Please try again later.',
        retryAfter: resetTimeSeconds,
        timestamp: new Date().toISOString()
      }
    });
  }

  // Set rate limit headers for successful requests
  const remaining = Math.max(0, maxRequests - rateLimitInfo.count);
  res.set({
    'X-RateLimit-Limit': maxRequests.toString(),
    'X-RateLimit-Remaining': remaining.toString(),
    'X-RateLimit-Reset': rateLimitInfo.resetTime.toString()
  });

  // Warn when approaching rate limit
  if (remaining <= 10) {
    console.warn(`⚠️ IP ${ip} approaching rate limit: ${remaining} requests remaining`);
  }

  next();
}

// Enhanced rate limiter for specific endpoints
export function createRateLimiter(options: {
  windowMs?: number;
  maxRequests?: number;
  message?: string;
  skipSuccessfulRequests?: boolean;
  skipFailedRequests?: boolean;
}) {
  const {
    windowMs = 60 * 1000,
    maxRequests = API.RATE_LIMIT.REQUESTS_PER_MINUTE,
    message = 'Too many requests',
    skipSuccessfulRequests = false,
    skipFailedRequests = false
  } = options;

  const store = new Map<string, RateLimitInfo>();

  return (req: Request, res: Response, next: NextFunction): void | Response => {
    const ip = getClientIP(req);
    const now = Date.now();

    // Get or create rate limit info
    let info = store.get(ip);
    
    if (!info || now > info.resetTime) {
      info = {
        count: 0,
        resetTime: now + windowMs,
        blocked: false
      };
    }

    // Skip counting based on options
    const shouldSkip = (skipSuccessfulRequests && res.statusCode < 400) ||
                      (skipFailedRequests && res.statusCode >= 400);

    if (!shouldSkip) {
      info.count++;
      store.set(ip, info);
    }

    // Check rate limit
    if (info.count > maxRequests) {
      const resetTimeSeconds = Math.ceil((info.resetTime - now) / 1000);
      
      res.set({
        'X-RateLimit-Limit': maxRequests.toString(),
        'X-RateLimit-Remaining': '0',
        'X-RateLimit-Reset': info.resetTime.toString(),
        'Retry-After': resetTimeSeconds.toString()
      });

      return res.status(429).json({
        success: false,
        error: {
          code: 'RATE_LIMIT_EXCEEDED',
          message,
          retryAfter: resetTimeSeconds,
          timestamp: new Date().toISOString()
        }
      });
    }

    // Set headers
    const remaining = Math.max(0, maxRequests - info.count);
    res.set({
      'X-RateLimit-Limit': maxRequests.toString(),
      'X-RateLimit-Remaining': remaining.toString(),
      'X-RateLimit-Reset': info.resetTime.toString()
    });

    next();
  };
}

// Specific rate limiters for different endpoints
export const uploadRateLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000, // 15 minutes
  maxRequests: 10, // 10 uploads per 15 minutes
  message: 'Too many file uploads. Please try again later.'
});

export const authRateLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000, // 15 minutes
  maxRequests: 5, // 5 login attempts per 15 minutes
  message: 'Too many authentication attempts. Please try again later.',
  skipSuccessfulRequests: true
});

export const analysisRateLimiter = createRateLimiter({
  windowMs: 60 * 1000, // 1 minute
  maxRequests: 5, // 5 analysis requests per minute
  message: 'Too many analysis requests. Please wait before requesting another analysis.'
});

// Helper function to get client IP
function getClientIP(req: Request): string {
  return req.ip ||
    req.connection.remoteAddress ||
    req.socket.remoteAddress ||
    (req.headers['x-forwarded-for'] as string)?.split(',')[0]?.trim() ||
    (req.headers['x-real-ip'] as string) ||
    'unknown';
}

// Whitelist certain IPs (for development/testing)
export function createWhitelistMiddleware(whitelist: string[]) {
  return (req: Request, res: Response, next: NextFunction): void | Response => {
    const ip = getClientIP(req);
    
    if (whitelist.includes(ip)) {
      console.log(`✅ Whitelisted IP ${ip} bypassing rate limit`);
      return next();
    }
    
    rateLimiter(req, res, next);
  };
}