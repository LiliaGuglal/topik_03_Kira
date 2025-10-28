"use strict";
// Constants for KickAI Judge application
Object.defineProperty(exports, "__esModule", { value: true });
exports.USER_ROLES = exports.MATCH_STATUS = exports.CAMERA_POSITIONS = exports.DATABASE_CONFIG = exports.WEBSOCKET_EVENTS = exports.SUBSCRIPTION_TYPES = exports.ANALYSIS_CONFIG = exports.FILE_LIMITS = exports.ERROR_MESSAGES = exports.ERROR_CODES = exports.API = void 0;
exports.API = {
    BASE_URL: process.env.API_BASE_URL || 'http://localhost:3001',
    ENDPOINTS: {
        MATCHES: '/api/matches',
        ANALYSIS: '/api/analysis',
        CLIPS: '/api/clips',
        USERS: '/api/users',
        AUTH: '/api/auth',
        TOURNAMENTS: '/api/tournaments'
    }
};
exports.ERROR_CODES = {
    // Authentication & Authorization
    UNAUTHORIZED: 'UNAUTHORIZED',
    FORBIDDEN: 'FORBIDDEN',
    INVALID_TOKEN: 'INVALID_TOKEN',
    TOKEN_EXPIRED: 'TOKEN_EXPIRED',
    // Validation
    INVALID_INPUT: 'INVALID_INPUT',
    MISSING_FIELD: 'MISSING_FIELD',
    INVALID_FORMAT: 'INVALID_FORMAT',
    // Resources
    NOT_FOUND: 'NOT_FOUND',
    ALREADY_EXISTS: 'ALREADY_EXISTS',
    // File handling
    FILE_TOO_LARGE: 'FILE_TOO_LARGE',
    INVALID_FILE_TYPE: 'INVALID_FILE_TYPE',
    UPLOAD_FAILED: 'UPLOAD_FAILED',
    // Processing
    PROCESSING_ERROR: 'PROCESSING_ERROR',
    ANALYSIS_FAILED: 'ANALYSIS_FAILED',
    // System
    INTERNAL_SERVER_ERROR: 'INTERNAL_SERVER_ERROR',
    SERVICE_UNAVAILABLE: 'SERVICE_UNAVAILABLE',
    RATE_LIMIT_EXCEEDED: 'RATE_LIMIT_EXCEEDED'
};
exports.ERROR_MESSAGES = {
    uk: {
        // Authentication & Authorization
        UNAUTHORIZED: 'Необхідна авторизація',
        FORBIDDEN: 'Доступ заборонено',
        INVALID_TOKEN: 'Недійсний токен',
        TOKEN_EXPIRED: 'Токен прострочений',
        // Validation
        INVALID_INPUT: 'Некоректні вхідні дані',
        MISSING_FIELD: 'Відсутнє обов\'язкове поле',
        INVALID_FORMAT: 'Некоректний формат',
        // Resources
        NOT_FOUND: 'Ресурс не знайдено',
        ALREADY_EXISTS: 'Ресурс вже існує',
        // File handling
        FILE_TOO_LARGE: 'Файл занадто великий',
        INVALID_FILE_TYPE: 'Непідтримуваний тип файлу',
        UPLOAD_FAILED: 'Помилка завантаження файлу',
        // Processing
        PROCESSING_ERROR: 'Помилка обробки',
        ANALYSIS_FAILED: 'Помилка аналізу',
        // System
        INTERNAL_SERVER_ERROR: 'Внутрішня помилка сервера',
        SERVICE_UNAVAILABLE: 'Сервіс недоступний',
        RATE_LIMIT_EXCEEDED: 'Перевищено ліміт запитів'
    },
    en: {
        // Authentication & Authorization
        UNAUTHORIZED: 'Authentication required',
        FORBIDDEN: 'Access forbidden',
        INVALID_TOKEN: 'Invalid token',
        TOKEN_EXPIRED: 'Token expired',
        // Validation
        INVALID_INPUT: 'Invalid input data',
        MISSING_FIELD: 'Missing required field',
        INVALID_FORMAT: 'Invalid format',
        // Resources
        NOT_FOUND: 'Resource not found',
        ALREADY_EXISTS: 'Resource already exists',
        // File handling
        FILE_TOO_LARGE: 'File too large',
        INVALID_FILE_TYPE: 'Unsupported file type',
        UPLOAD_FAILED: 'File upload failed',
        // Processing
        PROCESSING_ERROR: 'Processing error',
        ANALYSIS_FAILED: 'Analysis failed',
        // System
        INTERNAL_SERVER_ERROR: 'Internal server error',
        SERVICE_UNAVAILABLE: 'Service unavailable',
        RATE_LIMIT_EXCEEDED: 'Rate limit exceeded'
    }
};
exports.FILE_LIMITS = {
    MAX_VIDEO_SIZE: 2 * 1024 * 1024 * 1024, // 2GB
    SUPPORTED_VIDEO_FORMATS: ['mp4', 'avi', 'mov'],
    MIN_RESOLUTION: {
        width: 1920,
        height: 1080
    },
    MIN_FPS: 60
};
exports.ANALYSIS_CONFIG = {
    CONFIDENCE_THRESHOLD: 0.8,
    REAL_TIME_DELAY_MS: 5000,
    CLIP_DURATION_SECONDS: 5,
    MAX_CAMERAS: 6,
    STRIKE_TYPES: ['jab', 'hook', 'uppercut', 'low-kick', 'high-kick', 'knee', 'elbow'],
    TARGET_ZONES: ['head', 'body', 'legs'],
    VIOLATION_TYPES: ['illegal-strike', 'holding', 'unsportsmanlike', 'low-blow', 'back-of-head']
};
exports.SUBSCRIPTION_TYPES = {
    FREE: {
        name: 'free',
        maxAnalysesPerMonth: 5,
        maxVideoDurationMinutes: 10,
        features: ['basic-statistics', 'pdf-export', 'email-support']
    },
    MONTHLY: {
        name: 'monthly',
        price: 29,
        maxAnalysesPerMonth: -1, // unlimited
        maxVideoDurationMinutes: -1, // unlimited
        features: [
            'unlimited-analyses',
            'full-statistics',
            'unlimited-video',
            'pdf-excel-export',
            'priority-support',
            'multi-angle-view',
            'ai-recommendations'
        ]
    },
    YEARLY: {
        name: 'yearly',
        price: 279,
        maxAnalysesPerMonth: -1, // unlimited
        maxVideoDurationMinutes: -1, // unlimited
        features: [
            'all-monthly-features',
            '20-percent-discount',
            'early-access',
            'personal-manager',
            'training-materials',
            'api-access'
        ]
    }
};
exports.WEBSOCKET_EVENTS = {
    // Client to Server
    SUBSCRIBE: 'subscribe',
    UNSUBSCRIBE: 'unsubscribe',
    PING: 'ping',
    // Server to Client
    MATCH_UPDATE: 'match-update',
    ROUND_UPDATE: 'round-update',
    EVENT: 'event',
    STATISTICS: 'statistics',
    SYSTEM_STATUS: 'system-status',
    PONG: 'pong',
    ERROR: 'error',
    WELCOME: 'welcome',
    SUBSCRIPTION_CONFIRMED: 'subscription-confirmed'
};
exports.DATABASE_CONFIG = {
    SQLITE_PATH: process.env.DATABASE_PATH || './data/kickai-judge.db',
    CONNECTION_TIMEOUT: 30000,
    BUSY_TIMEOUT: 30000
};
exports.CAMERA_POSITIONS = {
    FRONT: 'front',
    SIDE_LEFT: 'side-left',
    SIDE_RIGHT: 'side-right',
    CORNER_RED: 'corner-red',
    CORNER_BLUE: 'corner-blue',
    OVERHEAD: 'overhead'
};
exports.MATCH_STATUS = {
    SCHEDULED: 'scheduled',
    ACTIVE: 'active',
    COMPLETED: 'completed',
    CANCELLED: 'cancelled'
};
exports.USER_ROLES = {
    JUDGE: 'judge',
    FIGHTER: 'fighter',
    FAN: 'fan',
    ORGANIZER: 'organizer',
    ADMIN: 'admin'
};
//# sourceMappingURL=constants.js.map