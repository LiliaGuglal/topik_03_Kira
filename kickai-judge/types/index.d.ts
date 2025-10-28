export interface Fighter {
    id: string;
    name: string;
    weight: number;
    category: string;
    corner: 'red' | 'blue';
    country?: string;
    age?: number;
    record?: {
        wins: number;
        losses: number;
        draws: number;
    };
}
export interface Match {
    id: string;
    tournamentId: string;
    fighterA: Fighter;
    fighterB: Fighter;
    rounds: Round[];
    status: 'scheduled' | 'active' | 'completed' | 'cancelled';
    startTime: Date;
    endTime?: Date;
    venue?: string;
    referee?: string;
    judges?: string[];
}
export interface Round {
    number: number;
    duration: number;
    events: Event[];
    statistics: RoundStatistics;
    startTime?: Date;
    endTime?: Date;
}
export interface Event {
    id: string;
    timestamp: number;
    type: 'strike' | 'violation' | 'clinch' | 'knockdown';
    fighter: string;
    details: StrikeEvent | ViolationEvent | ClinchEvent;
    confidence: number;
    videoTimestamp?: number;
}
export interface StrikeEvent {
    strikeType: 'jab' | 'hook' | 'uppercut' | 'low-kick' | 'high-kick' | 'knee' | 'elbow';
    targetZone: 'head' | 'body' | 'legs';
    isClean: boolean;
    power: number;
    coordinates: {
        x: number;
        y: number;
    };
    blocked?: boolean;
    counter?: boolean;
}
export interface ViolationEvent {
    violationType: 'illegal-strike' | 'holding' | 'unsportsmanlike' | 'low-blow' | 'back-of-head';
    severity: 'warning' | 'point-deduction' | 'disqualification';
    description: string;
}
export interface ClinchEvent {
    duration: number;
    initiator: string;
    broken: boolean;
}
export interface RoundStatistics {
    fighterA: FighterStats;
    fighterB: FighterStats;
    recommendation: {
        winner: string;
        confidence: number;
        reasoning: string;
        scoreA: number;
        scoreB: number;
    };
    totalEvents: number;
    roundDuration: number;
}
export interface FighterStats {
    fighterId: string;
    totalStrikes: number;
    cleanStrikes: number;
    strikesByType: Record<string, number>;
    strikesByZone: Record<string, number>;
    accuracy: number;
    activity: number;
    score: number;
    violations: number;
    knockdowns: number;
    aggression: number;
    technique: number;
}
export interface MatchStatistics {
    matchId: string;
    overallStats: {
        fighterA: OverallFighterStats;
        fighterB: OverallFighterStats;
    };
    roundByRound: RoundStatistics[];
    finalRecommendation: {
        winner: string;
        method: 'decision' | 'knockout' | 'technical-knockout' | 'disqualification';
        confidence: number;
        reasoning: string;
    };
    highlights: VideoClip[];
}
export interface OverallFighterStats extends FighterStats {
    roundsWon: number;
    dominantRounds: number[];
    averageActivity: number;
    averageAccuracy: number;
    peakPerformanceRound: number;
}
export interface VideoClip {
    id: string;
    matchId: string;
    startTime: number;
    endTime: number;
    type: 'highlight' | 'controversy' | 'knockdown' | 'violation';
    description: string;
    annotations: Annotation[];
    thumbnailUrl?: string;
    videoUrl?: string;
}
export interface Annotation {
    type: 'arrow' | 'circle' | 'text' | 'slow-motion';
    coordinates: {
        x: number;
        y: number;
    };
    text?: string;
    color?: string;
    duration?: number;
}
export interface CameraConfig {
    id: string;
    name: string;
    position: 'front' | 'side-left' | 'side-right' | 'corner-red' | 'corner-blue' | 'overhead';
    resolution: string;
    fps: number;
    isActive: boolean;
    calibration?: {
        ringBounds: {
            x: number;
            y: number;
            width: number;
            height: number;
        };
        perspective: number[];
    };
}
export interface SystemConfig {
    cameras: CameraConfig[];
    analysisSettings: {
        confidenceThreshold: number;
        realTimeProcessing: boolean;
        enableViolationDetection: boolean;
        enableClipGeneration: boolean;
    };
    tournament?: {
        id: string;
        name: string;
        rules: string;
        organization: string;
    };
}
export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
    timestamp: Date;
}
export interface PaginatedResponse<T> extends ApiResponse<T[]> {
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}
export interface WebSocketMessage {
    type: 'match-update' | 'round-update' | 'event' | 'statistics' | 'system-status';
    matchId?: string;
    data: any;
    timestamp: Date;
}
export interface User {
    id: string;
    email: string;
    name: string;
    role: 'judge' | 'fighter' | 'fan' | 'organizer' | 'admin';
    preferences: {
        language: 'uk' | 'en';
        notifications: boolean;
        theme: 'dark' | 'light';
    };
    subscription?: {
        type: 'free' | 'monthly' | 'yearly';
        expiresAt?: Date;
        features: string[];
    };
}
export interface AuthToken {
    token: string;
    refreshToken: string;
    expiresAt: Date;
    user: User;
}
export interface AnalysisRequest {
    matchId: string;
    videoFiles: string[];
    settings: {
        realTime: boolean;
        generateClips: boolean;
        confidenceThreshold: number;
    };
}
export interface AnalysisResult {
    matchId: string;
    status: 'processing' | 'completed' | 'error';
    progress: number;
    statistics?: MatchStatistics;
    clips?: VideoClip[];
    error?: string;
    processingTime?: number;
}
//# sourceMappingURL=index.d.ts.map