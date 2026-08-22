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
  "adaptive-ai-mentor": {
    id: "adaptive-ai-mentor",
    title: "Adaptive AI Mentoring Chrome Extension (Kyrti AI)",
    subtitle: "Manifest V3 & Offline-First Local Intelligence Architecture",
    badge: "Privacy-Preserving & Learning-First",
    description: "Modular monorepo architecture separating LeetCode SPA route adapters, service worker event brokers, local IndexedDB timeline storage, and privacy-preserving learner state policy engines.",
    svgPath: "/kyrti_architecutre.svg",
    metrics: [
      { label: "Offline-First", value: "Local Storage", description: "Powered by Manifest V3 service workers & IndexedDB local timeline" },
      { label: "100%", value: "Privacy Guarded", description: "Zero source code or sensitive payload text transmitted or persisted" },
      { label: "Sub-10ms", value: "Hint Latency", description: "Deterministic non-escalating heuristic hint evaluation" }
    ],
    nodes: [
      {
        id: "adapter",
        name: "LeetCode SPA Adapter",
        type: "client",
        iconName: "Globe",
        protocol: "DOM Mutation / History API",
        tech: "TypeScript, RouteMonitor",
        description: "Instruments SPA history navigation (pushState/popstate) and extracts problem identity slugs without touching raw source code.",
        keyFeatures: ["DOM Selector isolation", "Session route reset", "Privacy telemetry filter"]
      },
      {
        id: "broker",
        name: "Extension Event Broker",
        type: "broker",
        iconName: "Zap",
        protocol: "MV3 Service Worker Messages",
        tech: "Chrome Manifest V3 Worker",
        description: "Deduplicates in-flight event observations, validates timestamps, and coordinates background lifecycle restarts.",
        keyFeatures: ["Session-scoped tokens", "Event deduplication", "Background lifecycle sync"]
      },
      {
        id: "idb-store",
        name: "IndexedDB Local Timeline Store",
        type: "database",
        iconName: "Database",
        protocol: "IndexedDB Local Store",
        tech: "IndexedDB, FIFO Retention",
        description: "Persists local sessions, events, decisions, and outbox with automated FIFO retention limits.",
        keyFeatures: ["Isolated object stores", "Automated FIFO trimming", "Offline local durability"]
      },
      {
        id: "core-engine",
        name: "Learner State & Policy Engine",
        type: "service",
        iconName: "Cpu",
        protocol: "Local Heuristic Evaluation",
        tech: "TypeScript, Monorepo Core",
        description: "Derives learner struggle state from typing cadences and elapsed time to trigger progressive, minimal hints.",
        keyFeatures: ["Learner state derivation", "Non-escalating hint ceiling", "Determinism guarantees"]
      },
      {
        id: "shadow-dom",
        name: "Shadow-DOM Mentor UI",
        type: "client",
        iconName: "Layout",
        protocol: "Shadow DOM Injection",
        tech: "React 18, Shadow DOM",
        description: "Mounts an isolated, style-encapsulated mentoring widget directly on LeetCode problem pages.",
        keyFeatures: ["Style isolation", "Non-intrusive bottom panel", "Interactive progressive hints"]
      }
    ],
    flowSteps: [
      {
        step: 1,
        title: "LeetCode SPA Event Observation",
        description: "LeetCodeAdapter observes editor typing frequency and attempt duration.",
        fromNode: "LeetCode SPA Adapter",
        toNode: "Extension Event Broker",
        payload: "Event: { type: 'TYPING_PAUSE', elapsedMs: 45000 }"
      },
      {
        step: 2,
        title: "Worker Message Coordination",
        description: "Event broker validates session token and passes payload to background service worker.",
        fromNode: "Extension Event Broker",
        toNode: "IndexedDB Local Timeline Store",
        payload: "IndexedDB: Put event into session timeline"
      },
      {
        step: 3,
        title: "Learner State & Policy Derivation",
        description: "Policy engine evaluates struggle state metrics against non-escalating ceiling rules.",
        fromNode: "IndexedDB Local Timeline Store",
        toNode: "Learner State & Policy Engine",
        payload: "State: { struggleIndex: 0.82, hintLevel: 'NUDGE_CONCEPT' }"
      },
      {
        step: 4,
        title: "Shadow-DOM Progressive Hint Render",
        description: "Displays minimal heuristic hint in isolated Shadow-DOM panel.",
        fromNode: "Learner State & Policy Engine",
        toNode: "Shadow-DOM Mentor UI",
        payload: "Render: 'Consider checking two-pointer loop termination condition.'"
      }
    ],
    decisions: [
      {
        title: "Offline-First Heuristics over Cloud LLM Solvers",
        rationale: "Cloud LLMs generate complete solutions that encourage copying, whereas local heuristics provide progressive nudges while preserving 100% privacy.",
        tradeOff: "Requires custom local rule engine development.",
        outcome: "Zero cloud API costs, sub-10ms response latency, and genuine learning growth."
      },
      {
        title: "Shadow-DOM Injection over Standard Page CSS",
        rationale: "LeetCode frequently updates global CSS stylesheets; Shadow-DOM guarantees complete style encapsulation and zero style leakage.",
        tradeOff: "Slightly complex event listener propagation.",
        outcome: "100% reliable UI overlay immune to LeetCode style updates."
      }
    ]
  },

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
  }
};
