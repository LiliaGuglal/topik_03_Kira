"use strict";
// Validation utilities for KickAI Judge application
Object.defineProperty(exports, "__esModule", { value: true });
exports.systemConfigSchema = exports.cameraConfigSchema = exports.analysisRequestSchema = exports.updateMatchSchema = exports.createMatchSchema = exports.userSchema = exports.eventSchema = exports.violationEventSchema = exports.strikeEventSchema = exports.matchSchema = exports.fighterSchema = exports.ValidationError = void 0;
exports.validateVideoFile = validateVideoFile;
exports.validateSchema = validateSchema;
exports.validateMatch = validateMatch;
exports.validateCreateMatch = validateCreateMatch;
exports.validateUpdateMatch = validateUpdateMatch;
exports.validateUser = validateUser;
exports.validateAnalysisRequest = validateAnalysisRequest;
exports.validateCameraConfig = validateCameraConfig;
exports.validateSystemConfig = validateSystemConfig;
exports.validateEmail = validateEmail;
exports.validatePassword = validatePassword;
exports.validateUUID = validateUUID;
const zod_1 = require("zod");
const constants_1 = require("./constants");
class ValidationError extends Error {
    constructor(message, code = constants_1.ERROR_CODES.INVALID_INPUT, field) {
        super(message);
        this.code = code;
        this.field = field;
        this.name = 'ValidationError';
    }
}
exports.ValidationError = ValidationError;
// Base schemas
exports.fighterSchema = zod_1.z.object({
    id: zod_1.z.string().uuid(),
    name: zod_1.z.string().min(1).max(100),
    weight: zod_1.z.number().positive(),
    category: zod_1.z.string().min(1).max(50),
    corner: zod_1.z.enum(['red', 'blue']),
    country: zod_1.z.string().optional(),
    age: zod_1.z.number().int().min(16).max(60).optional(),
    record: zod_1.z.object({
        wins: zod_1.z.number().int().min(0),
        losses: zod_1.z.number().int().min(0),
        draws: zod_1.z.number().int().min(0)
    }).optional()
});
exports.matchSchema = zod_1.z.object({
    id: zod_1.z.string().uuid(),
    tournamentId: zod_1.z.string().uuid(),
    fighterA: exports.fighterSchema,
    fighterB: exports.fighterSchema,
    status: zod_1.z.enum(['scheduled', 'active', 'completed', 'cancelled']),
    startTime: zod_1.z.date(),
    endTime: zod_1.z.date().optional(),
    venue: zod_1.z.string().optional(),
    referee: zod_1.z.string().optional(),
    judges: zod_1.z.array(zod_1.z.string()).optional()
});
exports.strikeEventSchema = zod_1.z.object({
    strikeType: zod_1.z.enum(['jab', 'hook', 'uppercut', 'low-kick', 'high-kick', 'knee', 'elbow']),
    targetZone: zod_1.z.enum(['head', 'body', 'legs']),
    isClean: zod_1.z.boolean(),
    power: zod_1.z.number().int().min(1).max(5),
    coordinates: zod_1.z.object({
        x: zod_1.z.number(),
        y: zod_1.z.number()
    }),
    blocked: zod_1.z.boolean().optional(),
    counter: zod_1.z.boolean().optional()
});
exports.violationEventSchema = zod_1.z.object({
    violationType: zod_1.z.enum(['illegal-strike', 'holding', 'unsportsmanlike', 'low-blow', 'back-of-head']),
    severity: zod_1.z.enum(['warning', 'point-deduction', 'disqualification']),
    description: zod_1.z.string().min(1).max(500)
});
exports.eventSchema = zod_1.z.object({
    id: zod_1.z.string().uuid(),
    timestamp: zod_1.z.number().min(0),
    type: zod_1.z.enum(['strike', 'violation', 'clinch', 'knockdown']),
    fighter: zod_1.z.string().uuid(),
    confidence: zod_1.z.number().min(0).max(1),
    videoTimestamp: zod_1.z.number().optional(),
    details: zod_1.z.union([exports.strikeEventSchema, exports.violationEventSchema, zod_1.z.object({})])
});
exports.userSchema = zod_1.z.object({
    id: zod_1.z.string().uuid(),
    email: zod_1.z.string().email(),
    name: zod_1.z.string().min(1).max(100),
    role: zod_1.z.enum(['judge', 'fighter', 'fan', 'organizer', 'admin']),
    preferences: zod_1.z.object({
        language: zod_1.z.enum(['uk', 'en']),
        notifications: zod_1.z.boolean(),
        theme: zod_1.z.enum(['dark', 'light'])
    }),
    subscription: zod_1.z.object({
        type: zod_1.z.enum(['free', 'monthly', 'yearly']),
        expiresAt: zod_1.z.date().optional(),
        features: zod_1.z.array(zod_1.z.string())
    }).optional()
});
// API request schemas
exports.createMatchSchema = zod_1.z.object({
    tournamentId: zod_1.z.string().uuid(),
    fighterA: exports.fighterSchema.omit({ id: true }),
    fighterB: exports.fighterSchema.omit({ id: true }),
    startTime: zod_1.z.string().datetime(),
    venue: zod_1.z.string().optional(),
    referee: zod_1.z.string().optional(),
    judges: zod_1.z.array(zod_1.z.string()).optional()
});
exports.updateMatchSchema = exports.createMatchSchema.partial();
exports.analysisRequestSchema = zod_1.z.object({
    matchId: zod_1.z.string().uuid(),
    videoFiles: zod_1.z.array(zod_1.z.string()).min(1).max(6),
    settings: zod_1.z.object({
        realTime: zod_1.z.boolean(),
        generateClips: zod_1.z.boolean(),
        confidenceThreshold: zod_1.z.number().min(0).max(1).default(constants_1.ANALYSIS_CONFIG.CONFIDENCE_THRESHOLD)
    })
});
exports.cameraConfigSchema = zod_1.z.object({
    id: zod_1.z.string().uuid(),
    name: zod_1.z.string().min(1).max(100),
    position: zod_1.z.enum(['front', 'side-left', 'side-right', 'corner-red', 'corner-blue', 'overhead']),
    resolution: zod_1.z.string().regex(/^\d+x\d+$/),
    fps: zod_1.z.number().int().min(30).max(240),
    isActive: zod_1.z.boolean(),
    calibration: zod_1.z.object({
        ringBounds: zod_1.z.object({
            x: zod_1.z.number(),
            y: zod_1.z.number(),
            width: zod_1.z.number(),
            height: zod_1.z.number()
        }),
        perspective: zod_1.z.array(zod_1.z.number())
    }).optional()
});
exports.systemConfigSchema = zod_1.z.object({
    cameras: zod_1.z.array(exports.cameraConfigSchema).max(6),
    analysisSettings: zod_1.z.object({
        confidenceThreshold: zod_1.z.number().min(0).max(1),
        realTimeProcessing: zod_1.z.boolean(),
        enableViolationDetection: zod_1.z.boolean(),
        enableClipGeneration: zod_1.z.boolean()
    }),
    tournament: zod_1.z.object({
        id: zod_1.z.string().uuid(),
        name: zod_1.z.string().min(1).max(200),
        rules: zod_1.z.string(),
        organization: zod_1.z.string()
    }).optional()
});
// File validation
function validateVideoFile(file) {
    // Check file size
    if (file.size > constants_1.FILE_LIMITS.MAX_VIDEO_SIZE) {
        throw new ValidationError(`File size exceeds maximum limit of ${constants_1.FILE_LIMITS.MAX_VIDEO_SIZE / (1024 * 1024 * 1024)}GB`, constants_1.ERROR_CODES.FILE_TOO_LARGE, 'file');
    }
    // Check file type
    const fileExtension = file.originalname.split('.').pop()?.toLowerCase();
    if (!fileExtension || !constants_1.FILE_LIMITS.SUPPORTED_VIDEO_FORMATS.includes(fileExtension)) {
        throw new ValidationError(`Unsupported file type. Supported formats: ${constants_1.FILE_LIMITS.SUPPORTED_VIDEO_FORMATS.join(', ')}`, constants_1.ERROR_CODES.INVALID_FILE_TYPE, 'file');
    }
    // Check MIME type
    const supportedMimeTypes = [
        'video/mp4',
        'video/avi',
        'video/quicktime'
    ];
    if (!supportedMimeTypes.includes(file.mimetype)) {
        throw new ValidationError('Invalid MIME type for video file', constants_1.ERROR_CODES.INVALID_FILE_TYPE, 'file');
    }
}
// Generic validation helper
function validateSchema(schema, data) {
    try {
        return schema.parse(data);
    }
    catch (error) {
        if (error instanceof zod_1.z.ZodError) {
            const firstError = error.errors[0];
            throw new ValidationError(firstError.message, constants_1.ERROR_CODES.INVALID_INPUT, firstError.path.join('.'));
        }
        throw error;
    }
}
// Specific validation functions
function validateMatch(data) {
    return validateSchema(exports.matchSchema, data);
}
function validateCreateMatch(data) {
    return validateSchema(exports.createMatchSchema, data);
}
function validateUpdateMatch(data) {
    return validateSchema(exports.updateMatchSchema, data);
}
function validateUser(data) {
    return validateSchema(exports.userSchema, data);
}
function validateAnalysisRequest(data) {
    return validateSchema(exports.analysisRequestSchema, data);
}
function validateCameraConfig(data) {
    return validateSchema(exports.cameraConfigSchema, data);
}
function validateSystemConfig(data) {
    return validateSchema(exports.systemConfigSchema, data);
}
// Email validation
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}
// Password validation
function validatePassword(password) {
    const errors = [];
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
function validateUUID(uuid) {
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    return uuidRegex.test(uuid);
}
//# sourceMappingURL=validation.js.map