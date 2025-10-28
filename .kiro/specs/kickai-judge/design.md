# Design Document

## Overview

KickAI Judge is a computer vision-based system that analyzes kickboxing matches in real-time using video input from cameras. The system employs a microservices architecture with separate components for video processing, AI analysis, data management, and user interfaces. It supports both local processing for amateur use and cloud-based processing for professional tournaments.

The system processes video streams through a computer vision pipeline that detects fighters, tracks movements, identifies strikes, and generates statistical analysis. Results are delivered through multiple interfaces: a web dashboard for judges, mobile apps for fighters and fans, and display systems for arena audiences.

## Architecture

### High-Level Architecture

```mermaid
graph TB
    subgraph "Input Layer"
        CAM[Cameras 1-6]
        PHONE[Smartphone Video]
        FILE[Video Files]
    end
    
    subgraph "Processing Layer"
        VS[Video Stream Service]
        CV[Computer Vision Engine]
        AI[AI Analysis Service]
        CLIP[Video Clip Generator]
    end
    
    subgraph "Data Layer"
        DB[(Database)]
        CACHE[(Redis Cache)]
        STORAGE[(Video Storage)]
    end
    
    subgraph "API Layer"
        API[REST API Gateway]
        WS[WebSocket Service]
        EXT[External APIs]
    end
    
    subgraph "Interface Layer"
        WEB[Judge Web Interface]
        MOBILE[Mobile App]
        ARENA[Arena Displays]
    end
    
    CAM --> VS
    PHONE --> VS
    FILE --> VS
    VS --> CV
    CV --> AI
    AI --> CLIP
    AI --> DB
    CLIP --> STORAGE
    
    API --> DB
    API --> CACHE
    WS --> CACHE
    
    WEB --> API
    WEB --> WS
    MOBILE --> API
    ARENA --> WS
    
    EXT --> AI
```

### Deployment Architecture

**Local Processing (Amateur)**
- Single laptop/desktop with GPU
- Local database (SQLite)
- Local video storage
- Direct camera/file input

**Cloud Processing (Professional)**
- AWS/Google Cloud infrastructure
- Distributed processing nodes
- Cloud database (PostgreSQL)
- Cloud storage (S3/Cloud Storage)
- Load balancers and auto-scaling

## Components and Interfaces

### Video Stream Service
**Purpose:** Handles video input from multiple sources and normalizes streams for processing.

**Key Functions:**
- Multi-camera synchronization using timestamps
- Video format conversion (MP4, AVI, MOV → standardized format)
- Frame rate normalization (60fps, 120fps)
- Quality validation (minimum 1080p)
- Stream buffering for real-time processing

**Interfaces:**
- Input: Camera streams, uploaded files, smartphone video
- Output: Normalized video frames to Computer Vision Engine
- Configuration: Camera settings, quality parameters

### Computer Vision Engine
**Purpose:** Core AI component that analyzes video frames to detect fighters, movements, and strikes.

**Key Functions:**
- Fighter detection and tracking using pose estimation
- Strike detection (jab, hook, low-kick, high-kick, knee)
- Contact point analysis for clean strike determination
- Movement speed calculation for power assessment
- Violation detection (illegal strikes, clinching)

**Technology Stack:**
- OpenCV for image processing
- TensorFlow/PyTorch for deep learning models
- YOLO or similar for object detection
- MediaPipe for pose estimation

**Interfaces:**
- Input: Video frames from Video Stream Service
- Output: Strike events, movement data to AI Analysis Service
- Models: Pre-trained models for strike classification

### AI Analysis Service
**Purpose:** Processes computer vision data to generate statistics, recommendations, and insights.

**Key Functions:**
- Strike counting and classification
- Activity level calculation
- Round scoring based on strike quality and quantity
- Winner recommendation generation
- Statistical analysis and reporting

**Integration:**
- xAI API for advanced machine learning operations
- Custom scoring algorithms based on kickboxing rules
- Real-time data processing with <5 second latency

**Interfaces:**
- Input: Strike events and movement data
- Output: Statistics, recommendations, alerts
- External: xAI API for ML processing

### Video Clip Generator
**Purpose:** Creates annotated video clips of key moments for review and sharing.

**Key Functions:**
- Automatic clip generation (3-5 seconds) for significant events
- Graphical annotations (arrows, highlights, slow-motion)
- Strike zone visualization
- Export in multiple formats for different platforms

**Interfaces:**
- Input: Video streams, event timestamps, annotation data
- Output: Annotated video clips
- Storage: Video file storage system

### Database Layer
**Purpose:** Stores match data, statistics, user information, and system configuration.

**Schema Design:**
- Matches: tournament info, fighters, rounds
- Events: strikes, violations, timestamps
- Statistics: aggregated data, historical analysis
- Users: judges, fighters, fans, preferences
- Configuration: system settings, camera setup

**Technology:**
- Local: SQLite for amateur deployments
- Cloud: PostgreSQL for professional tournaments
- Caching: Redis for real-time data

### API Gateway
**Purpose:** Provides unified access to system functionality for all client interfaces.

**Endpoints:**
- `/api/matches` - Match management
- `/api/analysis` - Real-time statistics
- `/api/clips` - Video clip access
- `/api/users` - User management
- `/api/tournaments` - Tournament integration

**Features:**
- Authentication and authorization
- Rate limiting
- Request/response logging
- API versioning

### WebSocket Service
**Purpose:** Enables real-time communication for live match updates.

**Functions:**
- Real-time statistics broadcasting
- Live event notifications
- Arena display updates
- Judge interface updates

## Data Models

### Match Data Model
```typescript
interface Match {
  id: string;
  tournamentId: string;
  fighterA: Fighter;
  fighterB: Fighter;
  rounds: Round[];
  status: 'scheduled' | 'active' | 'completed';
  startTime: Date;
  endTime?: Date;
}

interface Fighter {
  id: string;
  name: string;
  weight: number;
  category: string;
  corner: 'red' | 'blue';
}

interface Round {
  number: number;
  duration: number;
  events: Event[];
  statistics: RoundStatistics;
}
```

### Event Data Model
```typescript
interface Event {
  id: string;
  timestamp: number;
  type: 'strike' | 'violation' | 'clinch';
  fighter: string;
  details: StrikeEvent | ViolationEvent;
}

interface StrikeEvent {
  strikeType: 'jab' | 'hook' | 'low-kick' | 'high-kick' | 'knee';
  targetZone: 'head' | 'body' | 'legs';
  isClean: boolean;
  power: number; // 1-5 scale
  coordinates: { x: number; y: number };
}
```

### Statistics Data Model
```typescript
interface RoundStatistics {
  fighterA: FighterStats;
  fighterB: FighterStats;
  recommendation: {
    winner: string;
    confidence: number;
    reasoning: string;
  };
}

interface FighterStats {
  totalStrikes: number;
  cleanStrikes: number;
  strikesByType: Record<string, number>;
  accuracy: number;
  activity: number;
  score: number;
}
```

## Error Handling

### Video Processing Errors
- **Camera Failure:** Continue with remaining cameras, log incident
- **Poor Video Quality:** Reduce accuracy expectations, notify operators
- **Processing Delays:** Queue frames, process in batch if needed
- **Storage Issues:** Implement fallback storage, compress older clips

### AI Analysis Errors
- **Model Failures:** Fallback to simpler detection algorithms
- **API Timeouts:** Retry with exponential backoff, cache results
- **Accuracy Drops:** Alert administrators, suggest recalibration
- **Data Corruption:** Validate inputs, sanitize outputs

### System Integration Errors
- **Database Connectivity:** Use local cache, sync when restored
- **External API Failures:** Graceful degradation, offline mode
- **Network Issues:** Buffer data locally, sync when available
- **Authentication Errors:** Clear error messages, retry mechanisms

### User Interface Errors
- **Display Failures:** Show cached data, refresh automatically
- **Mobile App Crashes:** Auto-restart, preserve user data
- **Arena Screen Issues:** Fallback to basic statistics display
- **Localization Errors:** Default to English, log missing translations

## Testing Strategy

### Unit Testing
- Computer vision algorithms accuracy testing
- Strike classification model validation
- Statistical calculation verification
- API endpoint functionality testing
- Database operations testing

### Integration Testing
- End-to-end video processing pipeline
- Real-time data flow validation
- External API integration testing
- Multi-camera synchronization testing
- Cross-platform interface testing

### Performance Testing
- Video processing latency measurement
- Concurrent user load testing
- Database query optimization
- Memory usage profiling
- GPU utilization monitoring

### Accuracy Testing
- Strike detection accuracy validation (≥90% target)
- False positive/negative rate measurement
- Cross-validation with human judges
- Different video quality scenarios
- Various lighting and angle conditions

### User Acceptance Testing
- Judge interface usability testing
- Mobile app functionality testing
- Arena display visibility testing
- Accessibility compliance verification
- Localization accuracy testing

### Deployment Testing
- Local installation procedures
- Cloud deployment automation
- Backup and recovery procedures
- Security vulnerability scanning
- Performance monitoring setup