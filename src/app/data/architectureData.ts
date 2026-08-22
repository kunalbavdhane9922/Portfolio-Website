export interface ArchNode {
  id: string;
  name: string;
  type: "client" | "gateway" | "service" | "broker" | "database" | "ai" | "ml";
  iconName: string;
  protocol: string;
  tech: string;
  description: string;
  keyFeatures: string[];
}

export interface FlowStep {
  step: number;
  title: string;
  description: string;
  fromNode: string;
  toNode: string;
  payload: string;
}

export interface ArchDecision {
  title: string;
  rationale: string;
  tradeOff: string;
  outcome: string;
}

export interface Metric {
  label: string;
  value: string;
  description: string;
}

export interface SystemArchitecture {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  description: string;
  svgPath?: string;
  metrics: Metric[];
  nodes: ArchNode[];
  flowSteps: FlowStep[];
  decisions: ArchDecision[];
}

export const architecturesData: Record<string, SystemArchitecture> = {
  "sovereign-ai": {
    id: "sovereign-ai",
    title: "Sovereign AI Enterprise Protocol (SAEP)",
    subtitle: "AI Workforce Orchestration & Vector Governance Infrastructure",
    badge: "Event-Driven & Vector-Native",
    description: "Multi-tenant AI enterprise orchestration platform supporting decentralized agent workflows, asynchronous prompt streaming, and hybrid relational + vector search persistence.",
    svgPath: "/kyrti_architecutre.svg",
    metrics: [
      { label: "Sub-50ms", value: "Vector Latency", description: "Qdrant HNSW indexing for rapid semantic context retrieval" },
      { label: "10,000+", value: "Events / Sec", description: "Kafka distributed topic throughput for async agent tasks" },
      { label: "Multi-Tenant", value: "Strict Isolation", description: "Row-level security in Postgres combined with tenant vector spaces" }
    ],
    nodes: [
      {
        id: "ui",
        name: "React Web Dashboard",
        type: "client",
        iconName: "Layout",
        protocol: "HTTPS / WSS",
        tech: "React 18, Tailwind CSS, Vite",
        description: "Responsive interface for enterprise governance, live AI agent execution monitoring, and prompt engineering UI.",
        keyFeatures: ["Real-time streaming UI", "Role-based access", "Interactive token telemetry"]
      },
      {
        id: "gateway",
        name: "API Gateway & Router",
        type: "gateway",
        iconName: "ShieldCheck",
        protocol: "HTTP/2 REST",
        tech: "FastAPI / Nginx",
        description: "Authenticates requests, enforces rate limits per tenant, and dispatches prompt requests to streaming pipelines.",
        keyFeatures: ["JWT Auth validation", "Tenant rate limiting", "Request validation schema"]
      },
      {
        id: "kafka",
        name: "Apache Kafka Broker",
        type: "broker",
        iconName: "Layers",
        protocol: "TCP Event Stream",
        tech: "Apache Kafka, ZooKeeper/KRaft",
        description: "Decouples synchronous agent execution from long-running background prompt evaluation and vector indexing.",
        keyFeatures: ["Partitioned by Tenant ID", "At-least-once delivery", "High-throughput stream buffering"]
      },
      {
        id: "orchestrator",
        name: "Agentic Orchestrator Engine",
        type: "service",
        iconName: "Cpu",
        protocol: "gRPC / Async Python",
        tech: "Python, Domain-Driven Design",
        description: "Core execution loop that evaluates prompt trees, invokes tools, and coordinates multi-agent consensus.",
        keyFeatures: ["State machine orchestration", "Tool call safety checks", "Dynamic context injection"]
      },
      {
        id: "qdrant",
        name: "Qdrant Vector Engine",
        type: "ai",
        iconName: "BrainCircuit",
        protocol: "gRPC",
        tech: "Qdrant Vector DB",
        description: "High-dimensional vector storage enabling semantic memory search, RAG document retrieval, and prompt context matching.",
        keyFeatures: ["HNSW vector index", "Cosine similarity filter", "Payload filtered queries"]
      },
      {
        id: "postgres",
        name: "PostgreSQL Relational DB",
        type: "database",
        iconName: "Database",
        protocol: "SQL Pool",
        tech: "PostgreSQL, SQLAlchemy",
        description: "Persistent storage for organizational hierarchies, tenant configurations, audit logs, and transaction records.",
        keyFeatures: ["Acid compliant audit logs", "Row-level tenant isolation", "Optimized index partitioning"]
      }
    ],
    flowSteps: [
      {
        step: 1,
        title: "User Prompt Ingestion",
        description: "Client submits prompt request via HTTP/2 with JWT credentials.",
        fromNode: "React Web Dashboard",
        toNode: "API Gateway & Router",
        payload: "{ tenantId, agentConfigId, promptText }"
      },
      {
        step: 2,
        title: "Async Event Dispatch",
        description: "Gateway validates tenant quota and publishes task event to Kafka topic 'agent-tasks'.",
        fromNode: "API Gateway & Router",
        toNode: "Apache Kafka Broker",
        payload: "Topic: agent-tasks (Key: tenantId)"
      },
      {
        step: 3,
        title: "Semantic Memory Retrieval",
        description: "Agentic Orchestrator pulls event and queries Qdrant for semantic domain context.",
        fromNode: "Agentic Orchestrator Engine",
        toNode: "Qdrant Vector Engine",
        payload: "Vector Search Query (Top K=5, Cosine > 0.85)"
      },
      {
        step: 4,
        title: "Agent Execution & Audit Log",
        description: "Orchestrator generates response and records immutable audit trace in PostgreSQL.",
        fromNode: "Agentic Orchestrator Engine",
        toNode: "PostgreSQL Relational DB",
        payload: "INSERT INTO agent_execution_logs (...)"
      }
    ],
    decisions: [
      {
        title: "Kafka Event Bus vs Synchronous HTTP Calls",
        rationale: "LLM prompt completion and multi-agent reasoning can take seconds; synchronous HTTP risks client socket timeouts.",
        tradeOff: "Added operational complexity of managing Kafka clusters.",
        outcome: "Guaranteed system resiliency and smooth real-time streaming back to clients."
      },
      {
        title: "Hybrid Vector (Qdrant) + Relational (Postgres) Storage",
        rationale: "Relational DBs excel at RBAC and transaction logs, while specialized vector stores handle billion-scale vector embeddings with sub-50ms search.",
        tradeOff: "Data synchronization dual-write maintenance.",
        outcome: "Sub-50ms semantic search with strict enterprise security boundaries."
      }
    ]
  },

  "leetcode-tracker": {
    id: "leetcode-tracker",
    title: "LeetCode Tracker & DSA Coaching Platform",
    subtitle: "Asynchronous Background Processing & Aggregated Analytics Architecture",
    badge: "Async Queue & Aggregation Pipeline",
    description: "Full-stack analytics engine processing student coding submissions, running background sync jobs via Redis + BullMQ, and presenting real-time DSA growth dashboards.",
    svgPath: "/leetcode_dsa_system_architecture.svg",
    metrics: [
      { label: "60%", value: "Latency Reduction", description: "Achieved via MongoDB aggregation pipeline optimizations" },
      { label: "100%", value: "Non-Blocking UI", description: "Background BullMQ job workers handle heavy external LeetCode scraping" },
      { label: "Cache-Aside", value: "Redis Layer", description: "Sub-10ms response time for active dashboard user stats" }
    ],
    nodes: [
      {
        id: "frontend",
        name: "React Analytics Dashboard",
        type: "client",
        iconName: "BarChart3",
        protocol: "HTTPS REST",
        tech: "React, Tailwind CSS, Recharts",
        description: "Visualizes user progress heatmaps, topic-wise strengths/weaknesses, and algorithmic skill radar charts.",
        keyFeatures: ["Interactive heatmaps", "Recharts metrics rendering", "Progress goal setting"]
      },
      {
        id: "express-api",
        name: "Node.js / Express API Gateway",
        type: "service",
        iconName: "Server",
        protocol: "HTTP REST / JSON",
        tech: "Node.js, Express.js",
        description: "Handles user authentication, exposes GraphQL/REST endpoints, and queues synchronization jobs.",
        keyFeatures: ["JWT Authentication", "API Rate limiting", "Stateless horizontal scaling"]
      },
      {
        id: "redis-broker",
        name: "Redis Cache & Queue Broker",
        type: "broker",
        iconName: "Zap",
        protocol: "In-Memory RESP",
        tech: "Redis, BullMQ",
        description: "Serves as high-speed cache for frequent queries and background job message broker for BullMQ workers.",
        keyFeatures: ["Cache-aside for user stats", "BullMQ queue management", "Atomic counter operations"]
      },
      {
        id: "worker-pool",
        name: "BullMQ Async Job Workers",
        type: "service",
        iconName: "Workflow",
        protocol: "Worker Thread Pool",
        tech: "Node.js Worker Threads, Axios",
        description: "Background worker pool fetching user submission histories, parsing DSA tags, and recalculating proficiency scores.",
        keyFeatures: ["Exponential backoff retry", "Concurrency throttling", "Scheduled CRON synchronization"]
      },
      {
        id: "mongodb",
        name: "MongoDB Aggregation Database",
        type: "database",
        iconName: "Database",
        protocol: "BSON Mongo Wire",
        tech: "MongoDB Atlas, Mongoose",
        description: "Document store storing unstructured submission payloads and executing complex pipeline aggregations.",
        keyFeatures: ["Compound indexing ($group, $facet)", "Flexible problem schema", "Sharded cluster scaling"]
      }
    ],
    flowSteps: [
      {
        step: 1,
        title: "Sync Request Trigger",
        description: "User requests profile sync or CRON schedule triggers background updates.",
        fromNode: "React Analytics Dashboard",
        toNode: "Node.js / Express API Gateway",
        payload: "POST /api/v1/sync { userId: 'usr_8829' }"
      },
      {
        step: 2,
        title: "Enqueue Background Job",
        description: "API Gateway pushes sync job into Redis BullMQ queue and immediately returns HTTP 202 Accepted.",
        fromNode: "Node.js / Express API Gateway",
        toNode: "Redis Cache & Queue Broker",
        payload: "BullMQ Job: { type: 'FETCH_LEETCODE_STATS', userId }"
      },
      {
        step: 3,
        title: "Worker Processing & Scraping",
        description: "BullMQ worker picks up job, queries external endpoints, and calculates topic mastery breakdown.",
        fromNode: "Redis Cache & Queue Broker",
        toNode: "BullMQ Async Job Workers",
        payload: "Execution: Parse 400+ submissions, update radar matrix"
      },
      {
        step: 4,
        title: "Aggregation & Cache Update",
        description: "Worker persists computed aggregations into MongoDB and updates Redis warm cache.",
        fromNode: "BullMQ Async Job Workers",
        toNode: "MongoDB Aggregation Database",
        payload: "db.users.updateOne({ _id }, { $set: { stats } })"
      }
    ],
    decisions: [
      {
        title: "Asynchronous Background Workers (BullMQ) vs Sync Requests",
        rationale: "External API rate-limits and slow response times would freeze client HTTP requests if handled synchronously.",
        tradeOff: "Requires client polling or SSE for live sync status notification.",
        outcome: "100% responsive UI experience with zero request timeouts."
      },
      {
        title: "MongoDB Aggregation Pipelines for Skill Analytics",
        rationale: "Topic-wise problem metrics require dynamic filtering by difficulty, tag, and submission date.",
        tradeOff: "Requires strict index placement to avoid full collection scans.",
        outcome: "60% reduction in dashboard loading latency."
      }
    ]
  },

  "url-redirection": {
    id: "url-redirection",
    title: "Scalable URL Redirection Platform",
    subtitle: "High-Performance Low-Latency Microservices Infrastructure",
    badge: "Sub-10ms Latency & Cache-Aside",
    description: "Stateless microservice architecture designed for ultra-high throughput URL shortening and instant redirection with Base62 encoding and cache-aside optimization.",
    svgPath: "/scalable_url_redirection_system_architecture.svg",
    metrics: [
      { label: "< 10ms", value: "Redirect Latency", description: "Cache-hit response time delivered directly from Redis" },
      { label: "95%+", value: "Cache Hit Ratio", description: "Optimized cache-aside strategy for viral short URLs" },
      { label: "Zero", value: "Collision Rate", description: "Deterministic Base62 auto-increment ID encoding engine" }
    ],
    nodes: [
      {
        id: "client-request",
        name: "Client / Browser Traffic",
        type: "client",
        iconName: "Globe",
        protocol: "HTTP/1.1 & HTTP/2",
        tech: "Any Web Client / Mobile App",
        description: "Redirect traffic originating from user clicks on shortened links (e.g. domain.co/bX9a).",
        keyFeatures: ["Minimal HTTP overhead", "Supports 301 Permanent / 302 Temporary redirects"]
      },
      {
        id: "nginx-proxy",
        name: "Nginx Load Balancer",
        type: "gateway",
        iconName: "Shield",
        protocol: "HTTP Reverse Proxy",
        tech: "Nginx, Docker",
        description: "Distributes incoming traffic evenly across stateless FastAPI containers and terminates SSL.",
        keyFeatures: ["Round-robin load balancing", "SSL Termination", "Gzip compression"]
      },
      {
        id: "fastapi-cluster",
        name: "FastAPI Stateless Microservices",
        type: "service",
        iconName: "Cpu",
        protocol: "ASGI Async Python",
        tech: "FastAPI, Uvicorn, SQLAlchemy",
        description: "High-concurrency async service handling Base62 encoding, short URL lookup, and click telemetry.",
        keyFeatures: ["Non-blocking async I/O", "Base62 bi-directional hash engine", "Click counter dispatch"]
      },
      {
        id: "redis-cache",
        name: "Redis High-Speed Cache",
        type: "broker",
        iconName: "Zap",
        protocol: "In-Memory RESP",
        tech: "Redis Cluster",
        description: "Caches mapping between short code and original URL using LRU memory eviction strategy.",
        keyFeatures: ["Sub-5ms lookup latency", "LRU cache eviction", "TTL auto-expiration"]
      },
      {
        id: "mysql-db",
        name: "MySQL Relational Storage",
        type: "database",
        iconName: "Database",
        protocol: "TCP SQL Connection",
        tech: "MySQL 8.0, InnoDB",
        description: "Persistent storage for short code records, long URL mappings, user accounts, and index tables.",
        keyFeatures: ["Unique index on short_code", "Auto-incrementing primary key ID", "InnoDB transaction isolation"]
      }
    ],
    flowSteps: [
      {
        step: 1,
        title: "Short URL Request Ingress",
        description: "User navigates to short link 'http://short.link/9Xz1'.",
        fromNode: "Client / Browser Traffic",
        toNode: "Nginx Load Balancer",
        payload: "GET /9Xz1 HTTP/1.1"
      },
      {
        step: 2,
        title: "Proxy Dispatch",
        description: "Nginx routes request to an available FastAPI app container.",
        fromNode: "Nginx Load Balancer",
        toNode: "FastAPI Stateless Microservices",
        payload: "Pass request to Uvicorn worker"
      },
      {
        step: 3,
        title: "Redis Cache Query (Cache-Aside)",
        description: "FastAPI checks Redis cluster for key 'short_code:9Xz1'. If present, returns immediately (302 Redirect).",
        fromNode: "FastAPI Stateless Microservices",
        toNode: "Redis High-Speed Cache",
        payload: "GET short_code:9Xz1 -> Returns target URL"
      },
      {
        step: 4,
        title: "Database Fallback & Cache Warm",
        description: "On cache miss, queries MySQL indexed table, warms Redis cache, and responds with target URL.",
        fromNode: "FastAPI Stateless Microservices",
        toNode: "MySQL Relational Storage",
        payload: "SELECT target_url FROM urls WHERE short_code = '9Xz1' LIMIT 1"
      }
    ],
    decisions: [
      {
        title: "Base62 Encoding over Random Hash Strings",
        rationale: "Base62 (0-9, a-z, A-Z) derived from auto-increment IDs guarantees collision-free short strings with minimal string length.",
        tradeOff: "Predictable sequence unless obfuscated with bit-wise XOR integer mapping.",
        outcome: "Guaranteed 100% hash collision avoidance without database query retries."
      },
      {
        title: "Cache-Aside Pattern with Redis",
        rationale: "99% of URL redirection calls are read-heavy; storing active links in memory avoids MySQL disk read bottlenecks.",
        tradeOff: "Cache invalidation on link updates/deletions.",
        outcome: "Maintained <10ms response latency even during traffic spikes."
      }
    ]
  },

  "stock-analytics": {
    id: "stock-analytics",
    title: "Real-Time Stock Market Analytics Engine",
    subtitle: "High-Frequency Stream Processing & Technical Pattern Detection",
    badge: "Real-Time Streaming & Sliding Window",
    description: "Low-latency streaming architecture ingesting live stock ticker ticks, calculating technical patterns (Moving Averages, Candlesticks, Volume Spikes), and broadcasting signals to clients.",
    metrics: [
      { label: "Sub-15ms", value: "Tick Ingestion", description: "Stream processing pipeline latency from market feed to client" },
      { label: "Sliding Window", value: "Pattern Calculations", description: "Real-time moving average and candlestick pattern evaluation" },
      { label: "Pub/Sub", value: "Websocket Engine", description: "Concurrent WebSocket stream broadcast to web dashboards" }
    ],
    nodes: [
      {
        id: "market-feed",
        name: "Market Feed & Ticker API",
        type: "client",
        iconName: "Activity",
        protocol: "WebSocket / FIX",
        tech: "Financial Data Stream",
        description: "External exchange stream emitting real-time trade ticks (Symbol, Price, Volume, Timestamp).",
        keyFeatures: ["High-frequency tick feed", "Thousands of symbol updates/sec"]
      },
      {
        id: "kafka-ingest",
        name: "Kafka Tick Stream Pipeline",
        type: "broker",
        iconName: "Layers",
        protocol: "TCP Event Stream",
        tech: "Apache Kafka",
        description: "Buffers incoming raw financial ticks into partitioned symbol topics for processing engines.",
        keyFeatures: ["Topic partition by Ticker Symbol", "Zero data loss event log"]
      },
      {
        id: "calc-engine",
        name: "Python Stream Processing Engine",
        type: "service",
        iconName: "Cpu",
        protocol: "Async Python Streams",
        tech: "Python, NumPy, Pandas",
        description: "Computes 5-min/15-min moving averages, RSI index, volume anomaly spikes, and candlestick patterns in memory.",
        keyFeatures: ["In-memory sliding window algorithm", "Vectorized Pandas/NumPy calculation", "Pattern detection (Doji, Engulfing)"]
      },
      {
        id: "redis-pubsub",
        name: "Redis Pub/Sub & Memory Cache",
        type: "broker",
        iconName: "Zap",
        protocol: "Redis Pub/Sub",
        tech: "Redis Engine",
        description: "Broadcasts calculated technical signals and maintains latest OHLC price cache per ticker.",
        keyFeatures: ["Sub-millisecond pub/sub dispatch", "Transient signal buffer"]
      },
      {
        id: "ws-gateway",
        name: "FastAPI WebSocket Gateway",
        type: "gateway",
        iconName: "Radio",
        protocol: "WebSockets (WSS)",
        tech: "FastAPI WebSockets, React",
        description: "Maintains persistent bi-directional WebSocket client connections and pushes live technical alerts to dashboards.",
        keyFeatures: ["Connection connection pool management", "Client channel subscription filtering"]
      }
    ],
    flowSteps: [
      {
        step: 1,
        title: "Tick Stream Ingestion",
        description: "Live tick stream receives stock price update (e.g. AAPL $192.50, Vol: 5000).",
        fromNode: "Market Feed & Ticker API",
        toNode: "Kafka Tick Stream Pipeline",
        payload: "Topic: stock-ticks { symbol: 'AAPL', price: 192.50, timestamp }"
      },
      {
        step: 2,
        title: "Sliding Window Analysis",
        description: "Python stream worker consumes tick, updates sliding memory window, and detects technical chart pattern.",
        fromNode: "Kafka Tick Stream Pipeline",
        toNode: "Python Stream Processing Engine",
        payload: "Calculated: Bullish Engulfing pattern detected + Volume Spike 2.4x"
      },
      {
        step: 3,
        title: "Signal Pub/Sub Broadcast",
        description: "Detected pattern signal is published to Redis channel 'signals:AAPL'.",
        fromNode: "Python Stream Processing Engine",
        toNode: "Redis Pub/Sub & Memory Cache",
        payload: "PUBLISH signals:AAPL { pattern: 'Bullish Engulfing', confidence: 0.94 }"
      },
      {
        step: 4,
        title: "Live Dashboard Notification",
        description: "FastAPI WebSocket Gateway pushes real-time alert directly to subscribed web client.",
        fromNode: "Redis Pub/Sub & Memory Cache",
        toNode: "FastAPI WebSocket Gateway",
        payload: "WSS Push to subscriber -> Interactive chart highlight"
      }
    ],
    decisions: [
      {
        title: "In-Memory Sliding Window Processing over DB Queries",
        rationale: "Querying disk databases for every incoming tick to compute 50-period moving averages creates unbearable database IOPS load.",
        tradeOff: "Worker instance RAM requirements increase with number of tracked symbols.",
        outcome: "Sub-15ms pattern calculation and instant notification."
      },
      {
        title: "WebSocket Push Gateway over HTTP Polling",
        rationale: "HTTP polling wastes bandwidth and introduces latency; WebSockets provide immediate tick push.",
        tradeOff: "Requires active WebSocket connection state management.",
        outcome: "Real-time experience suitable for algorithmic trading triggers."
      }
    ]
  },

  "btech-vit": {
    id: "btech-vit",
    title: "Computer Engineering Academic & Core Systems Stack",
    subtitle: "Vishwakarma Institute of Technology (VIT Pune) Curriculum Architecture",
    badge: "CGPA 9.41/10.0 • Foundation",
    description: "Deep academic specialization in Data Structures & Algorithms, Operating Systems, Database Management Systems, and Object-Oriented Software Architecture.",
    metrics: [
      { label: "9.41 / 10", value: "Academic CGPA", description: "Consistent academic excellence in core computer engineering subjects" },
      { label: "Core CS", value: "System Fundamentals", description: "In-depth mastery of OS memory management, compilers, and DBMS internal engines" }
    ],
    nodes: [
      {
        id: "dsa",
        name: "Algorithms & Data Structures",
        type: "service",
        iconName: "Code",
        protocol: "Algorithm Theory",
        tech: "C++, STL, Advanced Graphs",
        description: "Graph algorithms, dynamic programming, tree traversals, and asymptotic time/space complexity optimization.",
        keyFeatures: ["Graph theory (Dijkstra, Tarjan)", "Dynamic programming optimization", "Custom memory allocators"]
      },
      {
        id: "os",
        name: "Operating Systems & Concurrency",
        type: "service",
        iconName: "Cpu",
        protocol: "Kernel POSIX APIs",
        tech: "C, Linux Syscalls, POSIX Threads",
        description: "Process synchronization, thread safety, semaphores, memory paging, and virtual memory management.",
        keyFeatures: ["Multithreaded mutex locking", "Page replacement algorithms", "File system inode indexing"]
      },
      {
        id: "dbms",
        name: "Database Systems Architecture",
        type: "database",
        iconName: "Database",
        protocol: "Relational Engine",
        tech: "SQL, B-Trees, WAL Logs",
        description: "Relational algebra, B+ Tree indexing internal design, Write-Ahead Logging (WAL), and ACID transaction isolation.",
        keyFeatures: ["B+ Tree index mechanics", "Concurrency control (2PL, MVCC)", "Query execution planner"]
      }
    ],
    flowSteps: [
      {
        step: 1,
        title: "Problem Abstraction & Algorithmic Design",
        description: "Formulate computational model and select optimal data structure.",
        fromNode: "Algorithms & Data Structures",
        toNode: "Operating Systems & Concurrency",
        payload: "Time Complexity O(N log N), Space O(N)"
      },
      {
        step: 2,
        title: "System Resource Allocation & Execution",
        description: "Process thread creation, memory management, and file descriptor handling.",
        fromNode: "Operating Systems & Concurrency",
        toNode: "Database Systems Architecture",
        payload: "Kernel Syscall execution & page allocation"
      }
    ],
    decisions: [
      {
        title: "Rigorous First-Principles Foundation",
        rationale: "Building software upon strong operating system and database internals theory produces far superior production architecture code.",
        tradeOff: "Requires dedicated study into low-level computer architecture.",
        outcome: "Ability to debug complex distributed system bugs at the kernel/network level."
      }
    ]
  },

  "research-sign-language": {
    id: "research-sign-language",
    title: "Sign Language Recognition AI Architecture",
    subtitle: "Published Academic Research • Real-Time Computer Vision Pipeline",
    badge: "Computer Vision & Deep Learning Pipeline",
    description: "Published research paper introducing a real-time computer vision pipeline for sign language hand landmark extraction, spatial classification, and instantaneous translation.",
    metrics: [
      { label: "30+ FPS", value: "Inference Speed", description: "Real-time webcam video stream processing and landmark tracking" },
      { label: "21 Points", value: "Hand Landmarks", description: "3D coordinates tracked per hand using MediaPipe vision model" },
      { label: "Research", value: "Published Paper", description: "Peer-reviewed academic research publication" }
    ],
    nodes: [
      {
        id: "cam-feed",
        name: "Camera Video Feed Ingestion",
        type: "client",
        iconName: "Camera",
        protocol: "OpenCV Stream",
        tech: "OpenCV, Python",
        description: "Captures high-frame-rate video input frames from standard webcams or mobile camera streams.",
        keyFeatures: ["Frame resizing & color space conversion", "Real-time buffer streaming"]
      },
      {
        id: "mediapipe",
        name: "MediaPipe Hand Landmark Extractor",
        type: "ai",
        iconName: "Fingerprint",
        protocol: "Inference Engine",
        tech: "Google MediaPipe Vision",
        description: "Detects hands in video frames and extracts 21 3D hand joint landmark coordinates (X, Y, Z).",
        keyFeatures: ["21 3D coordinate landmark extraction", "Lighting & angle invariant detection"]
      },
      {
        id: "classifier",
        name: "DL / ML Sign Classification Model",
        type: "ml",
        iconName: "BrainCircuit",
        protocol: "TensorFlow / PyTorch",
        tech: "LSTM / Random Forest Model",
        description: "Classifies sequences of normalized 3D hand coordinates into gestures and sign language words.",
        keyFeatures: ["Normalized feature vectors", "Temporal sequence tracking with LSTM"]
      },
      {
        id: "speech-synth",
        name: "Text-to-Speech & UI Output",
        type: "service",
        iconName: "Volume2",
        protocol: "Audio Synthesizer",
        tech: "pyttsx3 / Web Speech API",
        description: "Renders translated sign text onto screen overlay and synthesizes clear spoken audio output.",
        keyFeatures: ["Sub-100ms translation latency", "Multi-language voice output"]
      }
    ],
    flowSteps: [
      {
        step: 1,
        title: "Video Frame Capture",
        description: "Camera feed captures live video frame and passes to OpenCV preprocessor.",
        fromNode: "Camera Video Feed Ingestion",
        toNode: "MediaPipe Hand Landmark Extractor",
        payload: "Raw RGB Frame (640x480 @ 30fps)"
      },
      {
        step: 2,
        title: "Hand Coordinate Extraction",
        description: "MediaPipe locates hand joints and outputs 21 normalized (x, y, z) keypoints.",
        fromNode: "MediaPipe Hand Landmark Extractor",
        toNode: "DL / ML Sign Classification Model",
        payload: "Vector: [x0, y0, z0, ..., x20, y20, z20]"
      },
      {
        step: 3,
        title: "Gesture Classification",
        description: "Trained neural model predicts target sign letter/word with confidence score.",
        fromNode: "DL / ML Sign Classification Model",
        toNode: "Text-to-Speech & UI Output",
        payload: "Result: 'HELLO' (Confidence: 98.4%)"
      }
    ],
    decisions: [
      {
        title: "Landmark Extraction (MediaPipe) over Raw Pixel CNNs",
        rationale: "Processing 21 3D coordinates requires 100x less compute than feeding raw RGB image matrices into heavy 3D CNNs, enabling smooth execution on low-power devices.",
        tradeOff: "Model accuracy depends heavily on MediaPipe landmark tracking precision.",
        outcome: "Achieved 30+ FPS real-time performance on standard consumer laptops."
      }
    ]
  },

  "research-stock-charting": {
    id: "research-stock-charting",
    title: "Pattern-Based Candlestick Analysis Architecture",
    subtitle: "Published Academic Research • SciTePress Paper",
    badge: "Algorithmic Pattern Detection",
    description: "Published research paper establishing algorithmic pattern recognition models over historical and real-time stock candlestick charting data.",
    metrics: [
      { label: "92%+", value: "Pattern Precision", description: "Accurate detection of Doji, Hammer, and Engulfing candlestick formations" },
      { label: "SciTePress", value: "Published Paper", description: "Peer-reviewed international research paper publication" }
    ],
    nodes: [
      {
        id: "historical-data",
        name: "Financial Dataset Ingestion",
        type: "database",
        iconName: "Database",
        protocol: "CSV / Financial API",
        tech: "Pandas, Yahoo Finance API",
        description: "Ingests raw time-series OHLC (Open, High, Low, Close) stock market price data.",
        keyFeatures: ["Data cleaning & normalization", "Multi-timeframe aggregation"]
      },
      {
        id: "pattern-algo",
        name: "Candlestick Pattern Parser",
        type: "service",
        iconName: "LineChart",
        protocol: "Algorithmic Engine",
        tech: "Python, TA-Lib",
        description: "Applies mathematical geometric equations to identify technical patterns (Hammer, Shooting Star, Engulfing).",
        keyFeatures: ["Geometric body/shadow ratio calculation", "Trend confirmation filters"]
      },
      {
        id: "validation-engine",
        name: "Statistical Validation Engine",
        type: "ml",
        iconName: "CheckCircle2",
        protocol: "Backtesting Framework",
        tech: "Backtrader, SciPy",
        description: "Backtests detected patterns against historical price trends to calculate prediction probability scores.",
        keyFeatures: ["Risk/reward ratio evaluation", "Monte Carlo backtesting"]
      }
    ],
    flowSteps: [
      {
        step: 1,
        title: "OHLC Tick Resampling",
        description: "Aggregates tick data into 5-minute candlestick candles.",
        fromNode: "Financial Dataset Ingestion",
        toNode: "Candlestick Pattern Parser",
        payload: "Candle: { Open: 150, High: 155, Low: 149, Close: 154.5 }"
      },
      {
        step: 2,
        title: "Pattern Identification",
        description: "Calculates body height ratio vs upper/lower wicks to categorize candlestick pattern.",
        fromNode: "Candlestick Pattern Parser",
        toNode: "Statistical Validation Engine",
        payload: "Detected: 'Bullish Hammer' (Upper Wick: 10%, Lower Wick: 70%, Body: 20%)"
      }
    ],
    decisions: [
      {
        title: "Mathematical Rule Rulesets vs Black-Box Neural Networks",
        rationale: "Rule-based technical pattern algorithms offer 100% explainability and zero training bias for financial analysis.",
        tradeOff: "Requires rigorous mathematical parameter tuning.",
        outcome: "High precision pattern detection with clear mathematical validation."
      }
    ]
  }
};
