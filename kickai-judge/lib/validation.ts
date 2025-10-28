// Validation utilities for KickAI Judge application

import { z } from 'zod';
import { ERROR_CODES, FILE_LIMITS, ANALYSIS_CONFIG } from './constants';

export class ValidationError extends Error {
  constructor(
    message: string,
    public code: string = ERROR_CODES.INVALID_INPUT,
    public field?: string
  ) {
    super(message);
    this.name = 'ValidationError';
  }
}

// Base schemas
export const fighterSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1).max(100),
  weight: z.number().positive(),
  category: z.string().min(1).max(50),
  corner: z.enum(['red', 'blue']),
  country: z.string().optional(),
  age: z.number().int().min(16).max(60).optional(),
  record: z.object({
    wins: z.number().int().min(0),
    losses: z.number().int().min(0),
    draws: z.number().int().min(0)
  }).optional()
});

export const matchSchema = z.object({
  id: z.string().uuid(),
  tournamentId: z.string().uuid(),
  fighterA: fighterSchema,
  fighterB: fighterSchema,
  status: z.enum(['scheduled', 'active', 'completed', 'cancelled']),
  startTime: z.date(),
  endTime: z.date().optional(),
  venue: z.string().optional(),
  referee: z.string().optional(),
  judges: z.array(z.string()).optional()
});

export const strikeEventSchema = z.object({
  strikeType: z.enum(['jab', 'hook', 'uppercut', 'low-kick', 'high-kick', 'knee', 'elbow']),
  targetZone: z.enum(['head', 'body', 'legs']),
  isClean: z.boolean(),
  power: z.number().int().min(1).max(5),
  coordinates: z.object({
    x: z.number(),
    y: z.number()
  }),
  blocked: z.boolean().optional(),
  counter: z.boolean().optional()
});

export const violationEventSchema = z.object({
  violationType: z.enum(['illegal-strike', 'holding', 'unsportsmanlike', 'low-blow', 'back-of-head']),
  severity: z.enum(['warning', 'point-deduction', 'disqualification']),
  description: z.string().min(1).max(500)
});

export const eventSchema = z.object({
  id: z.string().uuid(),
  timestamp: z.number().min(0),
  type: z.enum(['strike', 'violation', 'clinch', 'knockdown']),
  fighter: z.string().uuid(),
  confidence: z.number().min(0).max(1),
  videoTimestamp: z.number().optional(),
  details: z.union([strikeEventSchema, violationEventSchema, z.object({})])
});

export const userSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email(),
  name: z.string().min(1).max(100),
  role: z.enum(['judge', 'fighter', 'fan', 'organizer', 'admin']),
  preferences: z.object({
    language: z.enum(['uk', 'en']),
    notifications: z.boolean(),
    theme: z.enum(['dark', 'light'])
  }),
  subscription: z.object({
    type: z.enum(['free', 'monthly', 'yearly']),
    expiresAt: z.date().optional(),
    features: z.array(z.string())
  }).optional()
});

// API request schemas
export const createMatchSchema = z.object({
  tournamentId: z.string().uuid(),
  fighterA: fighterSchema.omit({ id: true }),
  fighterB: fighterSchema.omit({ id: true }),
  startTime: z.string().datetime(),
  venue: z.string().optional(),
  referee: z.string().optional(),
  judges: z.array(z.string()).optional()
});

export const updateMatchSchema = createMatchSchema.partial();

export const analysisRequestSchema = z.object({
  matchId: z.string().uuid(),
  videoFiles: z.array(z.string()).min(1).max(6),
  settings: z.object({
    realTime: z.boolean(),
    generateClips: z.boolean(),
    confidenceThreshold: z.number().min(0).max(1).default(ANALYSIS_CONFIG.CONFIDENCE_THRESHOLD)
  })
});

export const cameraConfigSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1).max(100),
  position: z.enum(['front', 'side-left', 'side-right', 'corner-red', 'corner-blue', 'overhead']),
  resolution: z.string().regex(/^\d+x\d+$/),
  fps: z.number().int().min(30).max(240),
  isActive: z.boolean(),
  calibration: z.object({
    ringBounds: z.object({
      x: z.number(),
      y: z.number(),
      width: z.number(),
      height: z.number()
    }),
    perspective: z.array(z.number())
  }).optional()
});

export const systemConfigSchema = z.object({
  cameras: z.array(cameraConfigSchema).max(6),
  analysisSettings: z.object({
    confidenceThreshold: z.number().min(0).max(1),
    realTimeProcessing: z.boolean(),
    enableViolationDetection: z.boolean(),
    enableClipGeneration: z.boolean()
  }),
  tournament: z.object({
    id: z.string().uuid(),
    name: z.string().min(1).max(200),
    rules: z.string(),
    organization: z.string()
  }).optional()
});

// File validation
export function validateVideoFile(file: Express.Multer.File): void {
  // Check file size
  if (file.size > FILE_LIMITS.MAX_VIDEO_SIZE) {
    throw new ValidationError(
      `File size exceeds maximum limit of ${FILE_LIMITS.MAX_VIDEO_SIZE / (1024 * 1024 * 1024)}GB`,
      ERROR_CODES.FILE_TOO_LARGE,
      'file'
    );
  }

  // Check file type
  const fileExtension = file.originalname.split('.').pop()?.toLowerCase();
  if (!fileExtension || !FILE_LIMITS.SUPPORTED_VIDEO_FORMATS.includes(fileExtension as any)) {
    throw new ValidationError(
      `Unsupported file type. Supported formats: ${FILE_LIMITS.SUPPORTED_VIDEO_FORMATS.join(', ')}`,
      ERROR_CODES.INVALID_FILE_TYPE,
      'file'
    );
  }

  // Check MIME type
  const supportedMimeTypes = [
    'video/mp4',
    'video/avi',
    'video/quicktime'
  ];
  
  if (!supportedMimeTypes.includes(file.mimetype)) {
    throw new ValidationError(
      'Invalid MIME type for video file',
      ERROR_CODES.INVALID_FILE_TYPE,
      'file'
    );
  }
}

// Generic validation helper
export function validateSchema<T>(schema: z.ZodSchema<T>, data: unknown): T {
  try {
    return schema.parse(data);
  } catch (error) {
    if (error instanceof z.ZodError) {
      const firstError = error.errors[0];
      throw new ValidationError(
        firstError.message,
        ERROR_CODES.INVALID_INPUT,
        firstError.path.join('.')
      );
    }
    throw error;
  }
}

// Specific validation functions
export function validateMatch(data: unknown) {
  return validateSchema(matchSchema, data);
}

export function validateCreateMatch(data: unknown) {
  return validateSchema(createMatchSchema, data);
}

export function validateUpdateMatch(data: unknown) {
  return validateSchema(updateMatchSchema, data);
}

export function validateUser(data: unknown) {
  return validateSchema(userSchema, data);
}

export function validateAnalysisRequest(data: unknown) {
  return validateSchema(analysisRequestSchema, data);
}

export function validateCameraConfig(data: unknown) {
  return validateSchema(cameraConfigSchema, data);
}

export function validateSystemConfig(data: unknown) {
  return validateSchema(systemConfigSchema, data);
}

// Email validation
export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Password validation
export function validatePassword(password: string): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];
  
  if (password.length < 8) {
    errors.push('Password must be at least 8 characters long');
  }
  
  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter');
  }
  
  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter');
  }
  
  if (!/\d/.test(password)) {
    errors.push('Password must contain at least one number');
  }
  
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    errors.push('Password must contain at least one special character');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
}

// UUID validation
export function validateUUID(uuid: string): boolean {
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  return uuidRegex.test(uuid);
}