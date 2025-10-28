export declare const API: {
    readonly BASE_URL: string;
    readonly ENDPOINTS: {
        readonly MATCHES: "/api/matches";
        readonly ANALYSIS: "/api/analysis";
        readonly CLIPS: "/api/clips";
        readonly USERS: "/api/users";
        readonly AUTH: "/api/auth";
        readonly TOURNAMENTS: "/api/tournaments";
    };
};
export declare const ERROR_CODES: {
    readonly UNAUTHORIZED: "UNAUTHORIZED";
    readonly FORBIDDEN: "FORBIDDEN";
    readonly INVALID_TOKEN: "INVALID_TOKEN";
    readonly TOKEN_EXPIRED: "TOKEN_EXPIRED";
    readonly INVALID_INPUT: "INVALID_INPUT";
    readonly MISSING_FIELD: "MISSING_FIELD";
    readonly INVALID_FORMAT: "INVALID_FORMAT";
    readonly NOT_FOUND: "NOT_FOUND";
    readonly ALREADY_EXISTS: "ALREADY_EXISTS";
    readonly FILE_TOO_LARGE: "FILE_TOO_LARGE";
    readonly INVALID_FILE_TYPE: "INVALID_FILE_TYPE";
    readonly UPLOAD_FAILED: "UPLOAD_FAILED";
    readonly PROCESSING_ERROR: "PROCESSING_ERROR";
    readonly ANALYSIS_FAILED: "ANALYSIS_FAILED";
    readonly INTERNAL_SERVER_ERROR: "INTERNAL_SERVER_ERROR";
    readonly SERVICE_UNAVAILABLE: "SERVICE_UNAVAILABLE";
    readonly RATE_LIMIT_EXCEEDED: "RATE_LIMIT_EXCEEDED";
};
export declare const ERROR_MESSAGES: {
    readonly uk: {
        readonly UNAUTHORIZED: "Необхідна авторизація";
        readonly FORBIDDEN: "Доступ заборонено";
        readonly INVALID_TOKEN: "Недійсний токен";
        readonly TOKEN_EXPIRED: "Токен прострочений";
        readonly INVALID_INPUT: "Некоректні вхідні дані";
        readonly MISSING_FIELD: "Відсутнє обов'язкове поле";
        readonly INVALID_FORMAT: "Некоректний формат";
        readonly NOT_FOUND: "Ресурс не знайдено";
        readonly ALREADY_EXISTS: "Ресурс вже існує";
        readonly FILE_TOO_LARGE: "Файл занадто великий";
        readonly INVALID_FILE_TYPE: "Непідтримуваний тип файлу";
        readonly UPLOAD_FAILED: "Помилка завантаження файлу";
        readonly PROCESSING_ERROR: "Помилка обробки";
        readonly ANALYSIS_FAILED: "Помилка аналізу";
        readonly INTERNAL_SERVER_ERROR: "Внутрішня помилка сервера";
        readonly SERVICE_UNAVAILABLE: "Сервіс недоступний";
        readonly RATE_LIMIT_EXCEEDED: "Перевищено ліміт запитів";
    };
    readonly en: {
        readonly UNAUTHORIZED: "Authentication required";
        readonly FORBIDDEN: "Access forbidden";
        readonly INVALID_TOKEN: "Invalid token";
        readonly TOKEN_EXPIRED: "Token expired";
        readonly INVALID_INPUT: "Invalid input data";
        readonly MISSING_FIELD: "Missing required field";
        readonly INVALID_FORMAT: "Invalid format";
        readonly NOT_FOUND: "Resource not found";
        readonly ALREADY_EXISTS: "Resource already exists";
        readonly FILE_TOO_LARGE: "File too large";
        readonly INVALID_FILE_TYPE: "Unsupported file type";
        readonly UPLOAD_FAILED: "File upload failed";
        readonly PROCESSING_ERROR: "Processing error";
        readonly ANALYSIS_FAILED: "Analysis failed";
        readonly INTERNAL_SERVER_ERROR: "Internal server error";
        readonly SERVICE_UNAVAILABLE: "Service unavailable";
        readonly RATE_LIMIT_EXCEEDED: "Rate limit exceeded";
    };
};
export declare const FILE_LIMITS: {
    readonly MAX_VIDEO_SIZE: number;
    readonly SUPPORTED_VIDEO_FORMATS: readonly ["mp4", "avi", "mov"];
    readonly MIN_RESOLUTION: {
        readonly width: 1920;
        readonly height: 1080;
    };
    readonly MIN_FPS: 60;
};
export declare const ANALYSIS_CONFIG: {
    readonly CONFIDENCE_THRESHOLD: 0.8;
    readonly REAL_TIME_DELAY_MS: 5000;
    readonly CLIP_DURATION_SECONDS: 5;
    readonly MAX_CAMERAS: 6;
    readonly STRIKE_TYPES: readonly ["jab", "hook", "uppercut", "low-kick", "high-kick", "knee", "elbow"];
    readonly TARGET_ZONES: readonly ["head", "body", "legs"];
    readonly VIOLATION_TYPES: readonly ["illegal-strike", "holding", "unsportsmanlike", "low-blow", "back-of-head"];
};
export declare const SUBSCRIPTION_TYPES: {
    readonly FREE: {
        readonly name: "free";
        readonly maxAnalysesPerMonth: 5;
        readonly maxVideoDurationMinutes: 10;
        readonly features: readonly ["basic-statistics", "pdf-export", "email-support"];
    };
    readonly MONTHLY: {
        readonly name: "monthly";
        readonly price: 29;
        readonly maxAnalysesPerMonth: -1;
        readonly maxVideoDurationMinutes: -1;
        readonly features: readonly ["unlimited-analyses", "full-statistics", "unlimited-video", "pdf-excel-export", "priority-support", "multi-angle-view", "ai-recommendations"];
    };
    readonly YEARLY: {
        readonly name: "yearly";
        readonly price: 279;
        readonly maxAnalysesPerMonth: -1;
        readonly maxVideoDurationMinutes: -1;
        readonly features: readonly ["all-monthly-features", "20-percent-discount", "early-access", "personal-manager", "training-materials", "api-access"];
    };
};
export declare const WEBSOCKET_EVENTS: {
    readonly SUBSCRIBE: "subscribe";
    readonly UNSUBSCRIBE: "unsubscribe";
    readonly PING: "ping";
    readonly MATCH_UPDATE: "match-update";
    readonly ROUND_UPDATE: "round-update";
    readonly EVENT: "event";
    readonly STATISTICS: "statistics";
    readonly SYSTEM_STATUS: "system-status";
    readonly PONG: "pong";
    readonly ERROR: "error";
    readonly WELCOME: "welcome";
    readonly SUBSCRIPTION_CONFIRMED: "subscription-confirmed";
};
export declare const DATABASE_CONFIG: {
    readonly SQLITE_PATH: string;
    readonly CONNECTION_TIMEOUT: 30000;
    readonly BUSY_TIMEOUT: 30000;
};
export declare const CAMERA_POSITIONS: {
    readonly FRONT: "front";
    readonly SIDE_LEFT: "side-left";
    readonly SIDE_RIGHT: "side-right";
    readonly CORNER_RED: "corner-red";
    readonly CORNER_BLUE: "corner-blue";
    readonly OVERHEAD: "overhead";
};
export declare const MATCH_STATUS: {
    readonly SCHEDULED: "scheduled";
    readonly ACTIVE: "active";
    readonly COMPLETED: "completed";
    readonly CANCELLED: "cancelled";
};
export declare const USER_ROLES: {
    readonly JUDGE: "judge";
    readonly FIGHTER: "fighter";
    readonly FAN: "fan";
    readonly ORGANIZER: "organizer";
    readonly ADMIN: "admin";
};
//# sourceMappingURL=constants.d.ts.map