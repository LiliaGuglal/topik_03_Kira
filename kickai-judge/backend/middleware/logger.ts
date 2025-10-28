// Request logging middleware for KickAI Judge backend

import { Request, Response, NextFunction } from 'express';

interface LogEntry {
  timestamp: string;
  method: string;
  url: string;
  statusCode?: number;
  responseTime?: number;
  userAgent?: string;
  ip: string;
  userId?: string;
}

export function requestLogger(req: Request, res: Response, next: NextFunction): void {
  const startTime = Date.now();
  
  // Get client IP
  const ip = req.ip || 
    req.connection.remoteAddress || 
    req.socket.remoteAddress ||
    (req.headers['x-forwarded-for'] as string)?.split(',')[0] ||
    'unknown';

  // Create log entry
  const logEntry: LogEntry = {
    timestamp: new Date().toISOString(),
    method: req.method,
    url: req.url,
    userAgent: req.headers['user-agent'],
    ip: ip
  };

  // Log request
  console.log(`📥 ${req.method} ${req.url} - ${ip}`);

  // Override res.end to log response
  const originalEnd = res.end;
  res.end = function(chunk?: any, encoding?: any): Response {
    const responseTime = Date.now() - startTime;
    
    logEntry.statusCode = res.statusCode;
    logEntry.responseTime = responseTime;

    // Log response with appropriate emoji
    const statusEmoji = getStatusEmoji(res.statusCode);
    const responseTimeColor = responseTime > 1000 ? '🐌' : responseTime > 500 ? '⚠️' : '⚡';
    
    console.log(
      `📤 ${statusEmoji} ${req.method} ${req.url} - ${res.statusCode} - ${responseTime}ms ${responseTimeColor}`
    );

    // Log slow requests
    if (responseTime > 2000) {
      console.warn(`🐌 Slow request detected: ${req.method} ${req.url} took ${responseTime}ms`);
    }

    // Log errors
    if (res.statusCode >= 400) {
      console.error(`❌ Error response: ${req.method} ${req.url} - ${res.statusCode}`);
    }

    // Call original end method
    originalEnd.call(this, chunk, encoding);
    return this;
  };

  next();
}

function getStatusEmoji(statusCode: number): string {
  if (statusCode >= 200 && statusCode < 300) return '✅';
  if (statusCode >= 300 && statusCode < 400) return '↩️';
  if (statusCode >= 400 && statusCode < 500) return '❌';
  if (statusCode >= 500) return '💥';
  return '❓';
}

// Enhanced logger for development
export function developmentLogger(req: Request, res: Response, next: NextFunction): void {
  if (process.env.NODE_ENV !== 'development') {
    return next();
  }

  console.log('\n🔍 Request Details:');
  console.log(`   Method: ${req.method}`);
  console.log(`   URL: ${req.url}`);
  console.log(`   Headers:`, req.headers);
  
  if (req.body && Object.keys(req.body).length > 0) {
    console.log(`   Body:`, req.body);
  }
  
  if (req.query && Object.keys(req.query).length > 0) {
    console.log(`   Query:`, req.query);
  }
  
  if (req.params && Object.keys(req.params).length > 0) {
    console.log(`   Params:`, req.params);
  }

  next();
}

// Security logger for suspicious activities
export function securityLogger(req: Request, res: Response, next: NextFunction): void {
  const suspiciousPatterns = [
    /\.\./,  // Path traversal
    /<script/i,  // XSS attempts
    /union.*select/i,  // SQL injection
    /javascript:/i,  // JavaScript injection
  ];

  const url = req.url.toLowerCase();
  const userAgent = (req.headers['user-agent'] || '').toLowerCase();
  
  // Check for suspicious patterns
  const isSuspicious = suspiciousPatterns.some(pattern => 
    pattern.test(url) || pattern.test(userAgent)
  );

  if (isSuspicious) {
    console.warn(`🚨 Suspicious request detected:`);
    console.warn(`   IP: ${req.ip}`);
    console.warn(`   Method: ${req.method}`);
    console.warn(`   URL: ${req.url}`);
    console.warn(`   User-Agent: ${req.headers['user-agent']}`);
    console.warn(`   Timestamp: ${new Date().toISOString()}`);
  }

  // Check for rate limit violations (basic check)
  const ip = req.ip || 'unknown';
  const now = Date.now();
  
  // Simple in-memory rate tracking (in production, use Redis)
  if (!(global as any).requestCounts) {
    (global as any).requestCounts = new Map();
  }
  
  const requestCount = (global as any).requestCounts.get(ip) || { count: 0, resetTime: now + 60000 };
  
  if (now > requestCount.resetTime) {
    requestCount.count = 1;
    requestCount.resetTime = now + 60000;
  } else {
    requestCount.count++;
  }
  
  (global as any).requestCounts.set(ip, requestCount);
  
  // Log if rate limit is approaching
  if (requestCount.count > 80) {
    console.warn(`⚠️ High request rate from IP ${ip}: ${requestCount.count} requests/minute`);
  }

  next();
}