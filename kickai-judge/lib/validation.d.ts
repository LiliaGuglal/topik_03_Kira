import { z } from 'zod';
export declare class ValidationError extends Error {
    code: string;
    field?: string | undefined;
    constructor(message: string, code?: string, field?: string | undefined);
}
export declare const fighterSchema: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    weight: z.ZodNumber;
    category: z.ZodString;
    corner: z.ZodEnum<["red", "blue"]>;
    country: z.ZodOptional<z.ZodString>;
    age: z.ZodOptional<z.ZodNumber>;
    record: z.ZodOptional<z.ZodObject<{
        wins: z.ZodNumber;
        losses: z.ZodNumber;
        draws: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        wins: number;
        losses: number;
        draws: number;
    }, {
        wins: number;
        losses: number;
        draws: number;
    }>>;
}, "strip", z.ZodTypeAny, {
    id: string;
    name: string;
    weight: number;
    category: string;
    corner: "red" | "blue";
    country?: string | undefined;
    age?: number | undefined;
    record?: {
        wins: number;
        losses: number;
        draws: number;
    } | undefined;
}, {
    id: string;
    name: string;
    weight: number;
    category: string;
    corner: "red" | "blue";
    country?: string | undefined;
    age?: number | undefined;
    record?: {
        wins: number;
        losses: number;
        draws: number;
    } | undefined;
}>;
export declare const matchSchema: z.ZodObject<{
    id: z.ZodString;
    tournamentId: z.ZodString;
    fighterA: z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        weight: z.ZodNumber;
        category: z.ZodString;
        corner: z.ZodEnum<["red", "blue"]>;
        country: z.ZodOptional<z.ZodString>;
        age: z.ZodOptional<z.ZodNumber>;
        record: z.ZodOptional<z.ZodObject<{
            wins: z.ZodNumber;
            losses: z.ZodNumber;
            draws: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            wins: number;
            losses: number;
            draws: number;
        }, {
            wins: number;
            losses: number;
            draws: number;
        }>>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        name: string;
        weight: number;
        category: string;
        corner: "red" | "blue";
        country?: string | undefined;
        age?: number | undefined;
        record?: {
            wins: number;
            losses: number;
            draws: number;
        } | undefined;
    }, {
        id: string;
        name: string;
        weight: number;
        category: string;
        corner: "red" | "blue";
        country?: string | undefined;
        age?: number | undefined;
        record?: {
            wins: number;
            losses: number;
            draws: number;
        } | undefined;
    }>;
    fighterB: z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        weight: z.ZodNumber;
        category: z.ZodString;
        corner: z.ZodEnum<["red", "blue"]>;
        country: z.ZodOptional<z.ZodString>;
        age: z.ZodOptional<z.ZodNumber>;
        record: z.ZodOptional<z.ZodObject<{
            wins: z.ZodNumber;
            losses: z.ZodNumber;
            draws: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            wins: number;
            losses: number;
            draws: number;
        }, {
            wins: number;
            losses: number;
            draws: number;
        }>>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        name: string;
        weight: number;
        category: string;
        corner: "red" | "blue";
        country?: string | undefined;
        age?: number | undefined;
        record?: {
            wins: number;
            losses: number;
            draws: number;
        } | undefined;
    }, {
        id: string;
        name: string;
        weight: number;
        category: string;
        corner: "red" | "blue";
        country?: string | undefined;
        age?: number | undefined;
        record?: {
            wins: number;
            losses: number;
            draws: number;
        } | undefined;
    }>;
    status: z.ZodEnum<["scheduled", "active", "completed", "cancelled"]>;
    startTime: z.ZodDate;
    endTime: z.ZodOptional<z.ZodDate>;
    venue: z.ZodOptional<z.ZodString>;
    referee: z.ZodOptional<z.ZodString>;
    judges: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
}, "strip", z.ZodTypeAny, {
    id: string;
    status: "scheduled" | "active" | "completed" | "cancelled";
    tournamentId: string;
    fighterA: {
        id: string;
        name: string;
        weight: number;
        category: string;
        corner: "red" | "blue";
        country?: string | undefined;
        age?: number | undefined;
        record?: {
            wins: number;
            losses: number;
            draws: number;
        } | undefined;
    };
    fighterB: {
        id: string;
        name: string;
        weight: number;
        category: string;
        corner: "red" | "blue";
        country?: string | undefined;
        age?: number | undefined;
        record?: {
            wins: number;
            losses: number;
            draws: number;
        } | undefined;
    };
    startTime: Date;
    endTime?: Date | undefined;
    venue?: string | undefined;
    referee?: string | undefined;
    judges?: string[] | undefined;
}, {
    id: string;
    status: "scheduled" | "active" | "completed" | "cancelled";
    tournamentId: string;
    fighterA: {
        id: string;
        name: string;
        weight: number;
        category: string;
        corner: "red" | "blue";
        country?: string | undefined;
        age?: number | undefined;
        record?: {
            wins: number;
            losses: number;
            draws: number;
        } | undefined;
    };
    fighterB: {
        id: string;
        name: string;
        weight: number;
        category: string;
        corner: "red" | "blue";
        country?: string | undefined;
        age?: number | undefined;
        record?: {
            wins: number;
            losses: number;
            draws: number;
        } | undefined;
    };
    startTime: Date;
    endTime?: Date | undefined;
    venue?: string | undefined;
    referee?: string | undefined;
    judges?: string[] | undefined;
}>;
export declare const strikeEventSchema: z.ZodObject<{
    strikeType: z.ZodEnum<["jab", "hook", "uppercut", "low-kick", "high-kick", "knee", "elbow"]>;
    targetZone: z.ZodEnum<["head", "body", "legs"]>;
    isClean: z.ZodBoolean;
    power: z.ZodNumber;
    coordinates: z.ZodObject<{
        x: z.ZodNumber;
        y: z.ZodNumber;
    }, "strip", z.ZodTypeAny, {
        x: number;
        y: number;
    }, {
        x: number;
        y: number;
    }>;
    blocked: z.ZodOptional<z.ZodBoolean>;
    counter: z.ZodOptional<z.ZodBoolean>;
}, "strip", z.ZodTypeAny, {
    strikeType: "jab" | "hook" | "uppercut" | "low-kick" | "high-kick" | "knee" | "elbow";
    targetZone: "head" | "body" | "legs";
    isClean: boolean;
    power: number;
    coordinates: {
        x: number;
        y: number;
    };
    blocked?: boolean | undefined;
    counter?: boolean | undefined;
}, {
    strikeType: "jab" | "hook" | "uppercut" | "low-kick" | "high-kick" | "knee" | "elbow";
    targetZone: "head" | "body" | "legs";
    isClean: boolean;
    power: number;
    coordinates: {
        x: number;
        y: number;
    };
    blocked?: boolean | undefined;
    counter?: boolean | undefined;
}>;
export declare const violationEventSchema: z.ZodObject<{
    violationType: z.ZodEnum<["illegal-strike", "holding", "unsportsmanlike", "low-blow", "back-of-head"]>;
    severity: z.ZodEnum<["warning", "point-deduction", "disqualification"]>;
    description: z.ZodString;
}, "strip", z.ZodTypeAny, {
    violationType: "illegal-strike" | "holding" | "unsportsmanlike" | "low-blow" | "back-of-head";
    severity: "warning" | "point-deduction" | "disqualification";
    description: string;
}, {
    violationType: "illegal-strike" | "holding" | "unsportsmanlike" | "low-blow" | "back-of-head";
    severity: "warning" | "point-deduction" | "disqualification";
    description: string;
}>;
export declare const eventSchema: z.ZodObject<{
    id: z.ZodString;
    timestamp: z.ZodNumber;
    type: z.ZodEnum<["strike", "violation", "clinch", "knockdown"]>;
    fighter: z.ZodString;
    confidence: z.ZodNumber;
    videoTimestamp: z.ZodOptional<z.ZodNumber>;
    details: z.ZodUnion<[z.ZodObject<{
        strikeType: z.ZodEnum<["jab", "hook", "uppercut", "low-kick", "high-kick", "knee", "elbow"]>;
        targetZone: z.ZodEnum<["head", "body", "legs"]>;
        isClean: z.ZodBoolean;
        power: z.ZodNumber;
        coordinates: z.ZodObject<{
            x: z.ZodNumber;
            y: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            x: number;
            y: number;
        }, {
            x: number;
            y: number;
        }>;
        blocked: z.ZodOptional<z.ZodBoolean>;
        counter: z.ZodOptional<z.ZodBoolean>;
    }, "strip", z.ZodTypeAny, {
        strikeType: "jab" | "hook" | "uppercut" | "low-kick" | "high-kick" | "knee" | "elbow";
        targetZone: "head" | "body" | "legs";
        isClean: boolean;
        power: number;
        coordinates: {
            x: number;
            y: number;
        };
        blocked?: boolean | undefined;
        counter?: boolean | undefined;
    }, {
        strikeType: "jab" | "hook" | "uppercut" | "low-kick" | "high-kick" | "knee" | "elbow";
        targetZone: "head" | "body" | "legs";
        isClean: boolean;
        power: number;
        coordinates: {
            x: number;
            y: number;
        };
        blocked?: boolean | undefined;
        counter?: boolean | undefined;
    }>, z.ZodObject<{
        violationType: z.ZodEnum<["illegal-strike", "holding", "unsportsmanlike", "low-blow", "back-of-head"]>;
        severity: z.ZodEnum<["warning", "point-deduction", "disqualification"]>;
        description: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        violationType: "illegal-strike" | "holding" | "unsportsmanlike" | "low-blow" | "back-of-head";
        severity: "warning" | "point-deduction" | "disqualification";
        description: string;
    }, {
        violationType: "illegal-strike" | "holding" | "unsportsmanlike" | "low-blow" | "back-of-head";
        severity: "warning" | "point-deduction" | "disqualification";
        description: string;
    }>, z.ZodObject<{}, "strip", z.ZodTypeAny, {}, {}>]>;
}, "strip", z.ZodTypeAny, {
    fighter: string;
    id: string;
    type: "strike" | "violation" | "clinch" | "knockdown";
    timestamp: number;
    confidence: number;
    details: {
        strikeType: "jab" | "hook" | "uppercut" | "low-kick" | "high-kick" | "knee" | "elbow";
        targetZone: "head" | "body" | "legs";
        isClean: boolean;
        power: number;
        coordinates: {
            x: number;
            y: number;
        };
        blocked?: boolean | undefined;
        counter?: boolean | undefined;
    } | {
        violationType: "illegal-strike" | "holding" | "unsportsmanlike" | "low-blow" | "back-of-head";
        severity: "warning" | "point-deduction" | "disqualification";
        description: string;
    } | {};
    videoTimestamp?: number | undefined;
}, {
    fighter: string;
    id: string;
    type: "strike" | "violation" | "clinch" | "knockdown";
    timestamp: number;
    confidence: number;
    details: {
        strikeType: "jab" | "hook" | "uppercut" | "low-kick" | "high-kick" | "knee" | "elbow";
        targetZone: "head" | "body" | "legs";
        isClean: boolean;
        power: number;
        coordinates: {
            x: number;
            y: number;
        };
        blocked?: boolean | undefined;
        counter?: boolean | undefined;
    } | {
        violationType: "illegal-strike" | "holding" | "unsportsmanlike" | "low-blow" | "back-of-head";
        severity: "warning" | "point-deduction" | "disqualification";
        description: string;
    } | {};
    videoTimestamp?: number | undefined;
}>;
export declare const userSchema: z.ZodObject<{
    id: z.ZodString;
    email: z.ZodString;
    name: z.ZodString;
    role: z.ZodEnum<["judge", "fighter", "fan", "organizer", "admin"]>;
    preferences: z.ZodObject<{
        language: z.ZodEnum<["uk", "en"]>;
        notifications: z.ZodBoolean;
        theme: z.ZodEnum<["dark", "light"]>;
    }, "strip", z.ZodTypeAny, {
        language: "uk" | "en";
        notifications: boolean;
        theme: "dark" | "light";
    }, {
        language: "uk" | "en";
        notifications: boolean;
        theme: "dark" | "light";
    }>;
    subscription: z.ZodOptional<z.ZodObject<{
        type: z.ZodEnum<["free", "monthly", "yearly"]>;
        expiresAt: z.ZodOptional<z.ZodDate>;
        features: z.ZodArray<z.ZodString, "many">;
    }, "strip", z.ZodTypeAny, {
        type: "free" | "monthly" | "yearly";
        features: string[];
        expiresAt?: Date | undefined;
    }, {
        type: "free" | "monthly" | "yearly";
        features: string[];
        expiresAt?: Date | undefined;
    }>>;
}, "strip", z.ZodTypeAny, {
    id: string;
    name: string;
    email: string;
    role: "judge" | "fighter" | "fan" | "organizer" | "admin";
    preferences: {
        language: "uk" | "en";
        notifications: boolean;
        theme: "dark" | "light";
    };
    subscription?: {
        type: "free" | "monthly" | "yearly";
        features: string[];
        expiresAt?: Date | undefined;
    } | undefined;
}, {
    id: string;
    name: string;
    email: string;
    role: "judge" | "fighter" | "fan" | "organizer" | "admin";
    preferences: {
        language: "uk" | "en";
        notifications: boolean;
        theme: "dark" | "light";
    };
    subscription?: {
        type: "free" | "monthly" | "yearly";
        features: string[];
        expiresAt?: Date | undefined;
    } | undefined;
}>;
export declare const createMatchSchema: z.ZodObject<{
    tournamentId: z.ZodString;
    fighterA: z.ZodObject<Omit<{
        id: z.ZodString;
        name: z.ZodString;
        weight: z.ZodNumber;
        category: z.ZodString;
        corner: z.ZodEnum<["red", "blue"]>;
        country: z.ZodOptional<z.ZodString>;
        age: z.ZodOptional<z.ZodNumber>;
        record: z.ZodOptional<z.ZodObject<{
            wins: z.ZodNumber;
            losses: z.ZodNumber;
            draws: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            wins: number;
            losses: number;
            draws: number;
        }, {
            wins: number;
            losses: number;
            draws: number;
        }>>;
    }, "id">, "strip", z.ZodTypeAny, {
        name: string;
        weight: number;
        category: string;
        corner: "red" | "blue";
        country?: string | undefined;
        age?: number | undefined;
        record?: {
            wins: number;
            losses: number;
            draws: number;
        } | undefined;
    }, {
        name: string;
        weight: number;
        category: string;
        corner: "red" | "blue";
        country?: string | undefined;
        age?: number | undefined;
        record?: {
            wins: number;
            losses: number;
            draws: number;
        } | undefined;
    }>;
    fighterB: z.ZodObject<Omit<{
        id: z.ZodString;
        name: z.ZodString;
        weight: z.ZodNumber;
        category: z.ZodString;
        corner: z.ZodEnum<["red", "blue"]>;
        country: z.ZodOptional<z.ZodString>;
        age: z.ZodOptional<z.ZodNumber>;
        record: z.ZodOptional<z.ZodObject<{
            wins: z.ZodNumber;
            losses: z.ZodNumber;
            draws: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            wins: number;
            losses: number;
            draws: number;
        }, {
            wins: number;
            losses: number;
            draws: number;
        }>>;
    }, "id">, "strip", z.ZodTypeAny, {
        name: string;
        weight: number;
        category: string;
        corner: "red" | "blue";
        country?: string | undefined;
        age?: number | undefined;
        record?: {
            wins: number;
            losses: number;
            draws: number;
        } | undefined;
    }, {
        name: string;
        weight: number;
        category: string;
        corner: "red" | "blue";
        country?: string | undefined;
        age?: number | undefined;
        record?: {
            wins: number;
            losses: number;
            draws: number;
        } | undefined;
    }>;
    startTime: z.ZodString;
    venue: z.ZodOptional<z.ZodString>;
    referee: z.ZodOptional<z.ZodString>;
    judges: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
}, "strip", z.ZodTypeAny, {
    tournamentId: string;
    fighterA: {
        name: string;
        weight: number;
        category: string;
        corner: "red" | "blue";
        country?: string | undefined;
        age?: number | undefined;
        record?: {
            wins: number;
            losses: number;
            draws: number;
        } | undefined;
    };
    fighterB: {
        name: string;
        weight: number;
        category: string;
        corner: "red" | "blue";
        country?: string | undefined;
        age?: number | undefined;
        record?: {
            wins: number;
            losses: number;
            draws: number;
        } | undefined;
    };
    startTime: string;
    venue?: string | undefined;
    referee?: string | undefined;
    judges?: string[] | undefined;
}, {
    tournamentId: string;
    fighterA: {
        name: string;
        weight: number;
        category: string;
        corner: "red" | "blue";
        country?: string | undefined;
        age?: number | undefined;
        record?: {
            wins: number;
            losses: number;
            draws: number;
        } | undefined;
    };
    fighterB: {
        name: string;
        weight: number;
        category: string;
        corner: "red" | "blue";
        country?: string | undefined;
        age?: number | undefined;
        record?: {
            wins: number;
            losses: number;
            draws: number;
        } | undefined;
    };
    startTime: string;
    venue?: string | undefined;
    referee?: string | undefined;
    judges?: string[] | undefined;
}>;
export declare const updateMatchSchema: z.ZodObject<{
    tournamentId: z.ZodOptional<z.ZodString>;
    fighterA: z.ZodOptional<z.ZodObject<Omit<{
        id: z.ZodString;
        name: z.ZodString;
        weight: z.ZodNumber;
        category: z.ZodString;
        corner: z.ZodEnum<["red", "blue"]>;
        country: z.ZodOptional<z.ZodString>;
        age: z.ZodOptional<z.ZodNumber>;
        record: z.ZodOptional<z.ZodObject<{
            wins: z.ZodNumber;
            losses: z.ZodNumber;
            draws: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            wins: number;
            losses: number;
            draws: number;
        }, {
            wins: number;
            losses: number;
            draws: number;
        }>>;
    }, "id">, "strip", z.ZodTypeAny, {
        name: string;
        weight: number;
        category: string;
        corner: "red" | "blue";
        country?: string | undefined;
        age?: number | undefined;
        record?: {
            wins: number;
            losses: number;
            draws: number;
        } | undefined;
    }, {
        name: string;
        weight: number;
        category: string;
        corner: "red" | "blue";
        country?: string | undefined;
        age?: number | undefined;
        record?: {
            wins: number;
            losses: number;
            draws: number;
        } | undefined;
    }>>;
    fighterB: z.ZodOptional<z.ZodObject<Omit<{
        id: z.ZodString;
        name: z.ZodString;
        weight: z.ZodNumber;
        category: z.ZodString;
        corner: z.ZodEnum<["red", "blue"]>;
        country: z.ZodOptional<z.ZodString>;
        age: z.ZodOptional<z.ZodNumber>;
        record: z.ZodOptional<z.ZodObject<{
            wins: z.ZodNumber;
            losses: z.ZodNumber;
            draws: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            wins: number;
            losses: number;
            draws: number;
        }, {
            wins: number;
            losses: number;
            draws: number;
        }>>;
    }, "id">, "strip", z.ZodTypeAny, {
        name: string;
        weight: number;
        category: string;
        corner: "red" | "blue";
        country?: string | undefined;
        age?: number | undefined;
        record?: {
            wins: number;
            losses: number;
            draws: number;
        } | undefined;
    }, {
        name: string;
        weight: number;
        category: string;
        corner: "red" | "blue";
        country?: string | undefined;
        age?: number | undefined;
        record?: {
            wins: number;
            losses: number;
            draws: number;
        } | undefined;
    }>>;
    startTime: z.ZodOptional<z.ZodString>;
    venue: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    referee: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    judges: z.ZodOptional<z.ZodOptional<z.ZodArray<z.ZodString, "many">>>;
}, "strip", z.ZodTypeAny, {
    tournamentId?: string | undefined;
    fighterA?: {
        name: string;
        weight: number;
        category: string;
        corner: "red" | "blue";
        country?: string | undefined;
        age?: number | undefined;
        record?: {
            wins: number;
            losses: number;
            draws: number;
        } | undefined;
    } | undefined;
    fighterB?: {
        name: string;
        weight: number;
        category: string;
        corner: "red" | "blue";
        country?: string | undefined;
        age?: number | undefined;
        record?: {
            wins: number;
            losses: number;
            draws: number;
        } | undefined;
    } | undefined;
    startTime?: string | undefined;
    venue?: string | undefined;
    referee?: string | undefined;
    judges?: string[] | undefined;
}, {
    tournamentId?: string | undefined;
    fighterA?: {
        name: string;
        weight: number;
        category: string;
        corner: "red" | "blue";
        country?: string | undefined;
        age?: number | undefined;
        record?: {
            wins: number;
            losses: number;
            draws: number;
        } | undefined;
    } | undefined;
    fighterB?: {
        name: string;
        weight: number;
        category: string;
        corner: "red" | "blue";
        country?: string | undefined;
        age?: number | undefined;
        record?: {
            wins: number;
            losses: number;
            draws: number;
        } | undefined;
    } | undefined;
    startTime?: string | undefined;
    venue?: string | undefined;
    referee?: string | undefined;
    judges?: string[] | undefined;
}>;
export declare const analysisRequestSchema: z.ZodObject<{
    matchId: z.ZodString;
    videoFiles: z.ZodArray<z.ZodString, "many">;
    settings: z.ZodObject<{
        realTime: z.ZodBoolean;
        generateClips: z.ZodBoolean;
        confidenceThreshold: z.ZodDefault<z.ZodNumber>;
    }, "strip", z.ZodTypeAny, {
        realTime: boolean;
        generateClips: boolean;
        confidenceThreshold: number;
    }, {
        realTime: boolean;
        generateClips: boolean;
        confidenceThreshold?: number | undefined;
    }>;
}, "strip", z.ZodTypeAny, {
    matchId: string;
    videoFiles: string[];
    settings: {
        realTime: boolean;
        generateClips: boolean;
        confidenceThreshold: number;
    };
}, {
    matchId: string;
    videoFiles: string[];
    settings: {
        realTime: boolean;
        generateClips: boolean;
        confidenceThreshold?: number | undefined;
    };
}>;
export declare const cameraConfigSchema: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    position: z.ZodEnum<["front", "side-left", "side-right", "corner-red", "corner-blue", "overhead"]>;
    resolution: z.ZodString;
    fps: z.ZodNumber;
    isActive: z.ZodBoolean;
    calibration: z.ZodOptional<z.ZodObject<{
        ringBounds: z.ZodObject<{
            x: z.ZodNumber;
            y: z.ZodNumber;
            width: z.ZodNumber;
            height: z.ZodNumber;
        }, "strip", z.ZodTypeAny, {
            x: number;
            y: number;
            width: number;
            height: number;
        }, {
            x: number;
            y: number;
            width: number;
            height: number;
        }>;
        perspective: z.ZodArray<z.ZodNumber, "many">;
    }, "strip", z.ZodTypeAny, {
        ringBounds: {
            x: number;
            y: number;
            width: number;
            height: number;
        };
        perspective: number[];
    }, {
        ringBounds: {
            x: number;
            y: number;
            width: number;
            height: number;
        };
        perspective: number[];
    }>>;
}, "strip", z.ZodTypeAny, {
    id: string;
    name: string;
    position: "front" | "side-left" | "side-right" | "corner-red" | "corner-blue" | "overhead";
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
    } | undefined;
}, {
    id: string;
    name: string;
    position: "front" | "side-left" | "side-right" | "corner-red" | "corner-blue" | "overhead";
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
    } | undefined;
}>;
export declare const systemConfigSchema: z.ZodObject<{
    cameras: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        position: z.ZodEnum<["front", "side-left", "side-right", "corner-red", "corner-blue", "overhead"]>;
        resolution: z.ZodString;
        fps: z.ZodNumber;
        isActive: z.ZodBoolean;
        calibration: z.ZodOptional<z.ZodObject<{
            ringBounds: z.ZodObject<{
                x: z.ZodNumber;
                y: z.ZodNumber;
                width: z.ZodNumber;
                height: z.ZodNumber;
            }, "strip", z.ZodTypeAny, {
                x: number;
                y: number;
                width: number;
                height: number;
            }, {
                x: number;
                y: number;
                width: number;
                height: number;
            }>;
            perspective: z.ZodArray<z.ZodNumber, "many">;
        }, "strip", z.ZodTypeAny, {
            ringBounds: {
                x: number;
                y: number;
                width: number;
                height: number;
            };
            perspective: number[];
        }, {
            ringBounds: {
                x: number;
                y: number;
                width: number;
                height: number;
            };
            perspective: number[];
        }>>;
    }, "strip", z.ZodTypeAny, {
        id: string;
        name: string;
        position: "front" | "side-left" | "side-right" | "corner-red" | "corner-blue" | "overhead";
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
        } | undefined;
    }, {
        id: string;
        name: string;
        position: "front" | "side-left" | "side-right" | "corner-red" | "corner-blue" | "overhead";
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
        } | undefined;
    }>, "many">;
    analysisSettings: z.ZodObject<{
        confidenceThreshold: z.ZodNumber;
        realTimeProcessing: z.ZodBoolean;
        enableViolationDetection: z.ZodBoolean;
        enableClipGeneration: z.ZodBoolean;
    }, "strip", z.ZodTypeAny, {
        confidenceThreshold: number;
        realTimeProcessing: boolean;
        enableViolationDetection: boolean;
        enableClipGeneration: boolean;
    }, {
        confidenceThreshold: number;
        realTimeProcessing: boolean;
        enableViolationDetection: boolean;
        enableClipGeneration: boolean;
    }>;
    tournament: z.ZodOptional<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        rules: z.ZodString;
        organization: z.ZodString;
    }, "strip", z.ZodTypeAny, {
        id: string;
        name: string;
        rules: string;
        organization: string;
    }, {
        id: string;
        name: string;
        rules: string;
        organization: string;
    }>>;
}, "strip", z.ZodTypeAny, {
    cameras: {
        id: string;
        name: string;
        position: "front" | "side-left" | "side-right" | "corner-red" | "corner-blue" | "overhead";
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
        } | undefined;
    }[];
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
    } | undefined;
}, {
    cameras: {
        id: string;
        name: string;
        position: "front" | "side-left" | "side-right" | "corner-red" | "corner-blue" | "overhead";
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
        } | undefined;
    }[];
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
    } | undefined;
}>;
export declare function validateVideoFile(file: Express.Multer.File): void;
export declare function validateSchema<T>(schema: z.ZodSchema<T>, data: unknown): T;
export declare function validateMatch(data: unknown): {
    id: string;
    status: "scheduled" | "active" | "completed" | "cancelled";
    tournamentId: string;
    fighterA: {
        id: string;
        name: string;
        weight: number;
        category: string;
        corner: "red" | "blue";
        country?: string | undefined;
        age?: number | undefined;
        record?: {
            wins: number;
            losses: number;
            draws: number;
        } | undefined;
    };
    fighterB: {
        id: string;
        name: string;
        weight: number;
        category: string;
        corner: "red" | "blue";
        country?: string | undefined;
        age?: number | undefined;
        record?: {
            wins: number;
            losses: number;
            draws: number;
        } | undefined;
    };
    startTime: Date;
    endTime?: Date | undefined;
    venue?: string | undefined;
    referee?: string | undefined;
    judges?: string[] | undefined;
};
export declare function validateCreateMatch(data: unknown): {
    tournamentId: string;
    fighterA: {
        name: string;
        weight: number;
        category: string;
        corner: "red" | "blue";
        country?: string | undefined;
        age?: number | undefined;
        record?: {
            wins: number;
            losses: number;
            draws: number;
        } | undefined;
    };
    fighterB: {
        name: string;
        weight: number;
        category: string;
        corner: "red" | "blue";
        country?: string | undefined;
        age?: number | undefined;
        record?: {
            wins: number;
            losses: number;
            draws: number;
        } | undefined;
    };
    startTime: string;
    venue?: string | undefined;
    referee?: string | undefined;
    judges?: string[] | undefined;
};
export declare function validateUpdateMatch(data: unknown): {
    tournamentId?: string | undefined;
    fighterA?: {
        name: string;
        weight: number;
        category: string;
        corner: "red" | "blue";
        country?: string | undefined;
        age?: number | undefined;
        record?: {
            wins: number;
            losses: number;
            draws: number;
        } | undefined;
    } | undefined;
    fighterB?: {
        name: string;
        weight: number;
        category: string;
        corner: "red" | "blue";
        country?: string | undefined;
        age?: number | undefined;
        record?: {
            wins: number;
            losses: number;
            draws: number;
        } | undefined;
    } | undefined;
    startTime?: string | undefined;
    venue?: string | undefined;
    referee?: string | undefined;
    judges?: string[] | undefined;
};
export declare function validateUser(data: unknown): {
    id: string;
    name: string;
    email: string;
    role: "judge" | "fighter" | "fan" | "organizer" | "admin";
    preferences: {
        language: "uk" | "en";
        notifications: boolean;
        theme: "dark" | "light";
    };
    subscription?: {
        type: "free" | "monthly" | "yearly";
        features: string[];
        expiresAt?: Date | undefined;
    } | undefined;
};
export declare function validateAnalysisRequest(data: unknown): {
    matchId: string;
    videoFiles: string[];
    settings: {
        realTime: boolean;
        generateClips: boolean;
        confidenceThreshold?: number | undefined;
    };
};
export declare function validateCameraConfig(data: unknown): {
    id: string;
    name: string;
    position: "front" | "side-left" | "side-right" | "corner-red" | "corner-blue" | "overhead";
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
    } | undefined;
};
export declare function validateSystemConfig(data: unknown): {
    cameras: {
        id: string;
        name: string;
        position: "front" | "side-left" | "side-right" | "corner-red" | "corner-blue" | "overhead";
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
        } | undefined;
    }[];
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
    } | undefined;
};
export declare function validateEmail(email: string): boolean;
export declare function validatePassword(password: string): {
    isValid: boolean;
    errors: string[];
};
export declare function validateUUID(uuid: string): boolean;
//# sourceMappingURL=validation.d.ts.map