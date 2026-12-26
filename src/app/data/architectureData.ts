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
    title: "Adaptive AI Mentoring Chrome Extension",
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
    title: "Sovereign AI Enterprise Protocol (Kyrti AI)",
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

  "jobsignal": {
    id: "jobsignal",
    title: "JobSignal — Evidence-Gated Job Ranking Engine",
    subtitle: "Hybrid Lexical + Dense Retrieval with Qualification-Aware Ranking",
    badge: "Evidence-Gated Ranking",
    description: "Two-stage job discovery pipeline that combines BM25 lexical retrieval with Sentence Transformer embeddings in FAISS, then applies a qualification-aware ranking layer separating candidate preferences from evidence-backed eligibility.",
    metrics: [
      { label: "Hybrid", value: "BM25 + Dense", description: "Lexical and semantic retrieval fused in a single candidate pool" },
      { label: "3-Way", value: "Disposition", description: "Recommend, Needs Verification, or Reject for every ranked job" },
      { label: "NDCG@10", value: "Evaluated", description: "Ranking quality measured alongside Recall@10 and constraint violations" }
    ],
    nodes: [
      {
        id: "console",
        name: "Streamlit Candidate Console",
        type: "client",
        iconName: "Layout",
        protocol: "HTTPS / SSE",
        tech: "Streamlit",
        description: "Collects candidate preferences and evidence, then presents ranked jobs with their evidence disposition.",
        keyFeatures: ["Preference capture", "Evidence upload", "Disposition badges"]
      },
      {
        id: "ranking-api",
        name: "FastAPI Ranking API",
        type: "gateway",
        iconName: "ShieldCheck",
        protocol: "HTTP REST",
        tech: "FastAPI, Python",
        description: "Orchestrates hybrid retrieval and qualification-aware ranking requests.",
        keyFeatures: ["Request validation", "Pipeline orchestration", "Evaluation endpoints"]
      },
      {
        id: "bm25-index",
        name: "BM25 Lexical Index",
        type: "database",
        iconName: "Database",
        protocol: "In-Process Index",
        tech: "BM25",
        description: "Ranks job documents by exact term overlap for high-precision keyword and requirement matching.",
        keyFeatures: ["Term-frequency scoring", "Fast lexical recall", "Requirement keyword coverage"]
      },
      {
        id: "faiss-index",
        name: "FAISS Dense Vector Index",
        type: "database",
        iconName: "Database",
        protocol: "Vector Similarity Search",
        tech: "Sentence Transformers, FAISS",
        description: "Retrieves semantically similar jobs using embedded job and candidate representations.",
        keyFeatures: ["Dense semantic recall", "Approximate nearest neighbor search", "Embedding similarity ranking"]
      },
      {
        id: "evidence-engine",
        name: "Qualification & Evidence Engine",
        type: "ai",
        iconName: "BrainCircuit",
        protocol: "RAG / LLM Reasoning",
        tech: "LLMs, RAG",
        description: "Checks mandatory requirements against candidate evidence and assigns a three-way evidence disposition.",
        keyFeatures: ["Mandatory requirement checks", "Missing evidence detection", "Constraint violation tracking"]
      }
    ],
    flowSteps: [
      {
        step: 1,
        title: "Candidate Request Ingestion",
        description: "Candidate preferences and evidence documents are submitted through the Streamlit console.",
        fromNode: "Streamlit Candidate Console",
        toNode: "FastAPI Ranking API",
        payload: "{ preferences, evidenceDocuments }"
      },
      {
        step: 2,
        title: "Hybrid Candidate Retrieval",
        description: "The API queries both lexical and dense indexes to build a fused job candidate pool.",
        fromNode: "FastAPI Ranking API",
        toNode: "BM25 Lexical Index",
        payload: "Query terms + Sentence Transformer embedding"
      },
      {
        step: 3,
        title: "Evidence-Gated Scoring",
        description: "The ranking layer evaluates mandatory requirements against evidence instead of similarity alone.",
        fromNode: "FAISS Dense Vector Index",
        toNode: "Qualification & Evidence Engine",
        payload: "Top-K jobs + candidate evidence chunks"
      },
      {
        step: 4,
        title: "Dispositioned Ranking Response",
        description: "Results are returned with Recommend, Needs Verification, or Reject dispositions and evaluation scores.",
        fromNode: "Qualification & Evidence Engine",
        toNode: "Streamlit Candidate Console",
        payload: "NDCG@10, Recall@10, hard-constraint violation rate"
      }
    ],
    decisions: [
      {
        title: "Hybrid BM25 + Dense Retrieval over a Single Retrieval Mode",
        rationale: "Lexical search catches exact requirement keywords while dense vectors recover semantic matches that keyword search misses.",
        tradeOff: "Two indexes must be maintained and result fusion tuned.",
        outcome: "Higher recall without sacrificing requirement-level precision."
      },
      {
        title: "Evidence-Gated Ranking over Similarity-Only Ranking",
        rationale: "High semantic similarity can hide unmet mandatory requirements and unverifiable candidate claims.",
        tradeOff: "Requires evidence extraction and explicit disposition states.",
        outcome: "Unsafe matches cannot bypass mandatory requirements."
      }
    ]
  },

  "warrant": {
    id: "warrant",
    title: "Warrant — Cause-Aware Agent Memory Diagnosis & Repair",
    subtitle: "Evidence-Based Conflict Resolution for Agent Memory",
    badge: "Cause-Aware Memory",
    description: "Memory diagnosis pipeline that classifies contradictions as genuine state changes, context-dependent observations, or unreliable information, then repairs only what is invalid while preserving valid history.",
    metrics: [
      { label: "3 Classes", value: "Conflict Causes", description: "State change, context-dependent observation, and unreliable information" },
      { label: "Evidence", value: "Based Resolution", description: "Source reliability, temporal validity, and contextual consistency" },
      { label: "Minimal", value: "Repair", description: "Preserves valid historical memory instead of naive overwriting" }
    ],
    nodes: [
      {
        id: "agent-client",
        name: "Agent Workflow Runtime",
        type: "client",
        iconName: "Workflow",
        protocol: "HTTP / Async Calls",
        tech: "Agentic Workflows",
        description: "Invokes memory reads and writes during multi-step agent execution.",
        keyFeatures: ["Memory read/write hooks", "Multi-step execution context", "Conflict event emission"]
      },
      {
        id: "memory-api",
        name: "FastAPI Memory Service",
        type: "gateway",
        iconName: "Server",
        protocol: "HTTP REST",
        tech: "FastAPI, Python",
        description: "Exposes memory ingestion, diagnosis, and repair operations to agent workflows.",
        keyFeatures: ["Write validation", "Diagnosis dispatch", "Repair audit trail"]
      },
      {
        id: "diagnosis-engine",
        name: "Cause-Aware Diagnosis Engine",
        type: "ai",
        iconName: "BrainCircuit",
        protocol: "LLM / RAG Reasoning",
        tech: "LLMs, RAG",
        description: "Compares conflicting memories and classifies the underlying cause before deciding to retain, update, or flag.",
        keyFeatures: ["Contradiction classification", "Source reliability scoring", "Temporal validity checks"]
      },
      {
        id: "memory-store",
        name: "PostgreSQL Memory Store",
        type: "database",
        iconName: "Database",
        protocol: "SQL Pool",
        tech: "PostgreSQL",
        description: "Stores memories with provenance, timestamps, and validity status for evidence-based resolution.",
        keyFeatures: ["Provenance tracking", "Temporal versioning", "Verification flags"]
      },
      {
        id: "repair-worker",
        name: "Minimal Repair Worker",
        type: "service",
        iconName: "Wrench",
        protocol: "Async Task Execution",
        tech: "Python",
        description: "Applies the smallest safe repair, preserving valid historical information and flagging uncertain records.",
        keyFeatures: ["Minimal modifications", "Historical preservation", "Verification queueing"]
      }
    ],
    flowSteps: [
      {
        step: 1,
        title: "Memory Write Observation",
        description: "An agent writes a new observation that may conflict with stored memory.",
        fromNode: "Agent Workflow Runtime",
        toNode: "FastAPI Memory Service",
        payload: "{ memoryId, observation, source, timestamp }"
      },
      {
        step: 2,
        title: "Conflict Diagnosis",
        description: "The diagnosis engine compares the observation against existing memory and classifies the conflict cause.",
        fromNode: "FastAPI Memory Service",
        toNode: "Cause-Aware Diagnosis Engine",
        payload: "Existing memory + new observation + provenance"
      },
      {
        step: 3,
        title: "Evidence-Based Decision",
        description: "Source reliability, temporal validity, and contextual consistency determine retain, update, or flag.",
        fromNode: "Cause-Aware Diagnosis Engine",
        toNode: "PostgreSQL Memory Store",
        payload: "Decision: RETAIN | UPDATE | NEEDS_VERIFICATION"
      },
      {
        step: 4,
        title: "Minimal Memory Repair",
        description: "Only invalid records are repaired; valid historical information remains intact and uncertain records are queued.",
        fromNode: "PostgreSQL Memory Store",
        toNode: "Minimal Repair Worker",
        payload: "Repair plan with verification queue entries"
      }
    ],
    decisions: [
      {
        title: "Cause-Aware Diagnosis over Naive Overwrite",
        rationale: "Not every contradiction is a stale fact; some are context-dependent observations or unreliable sources.",
        tradeOff: "Adds diagnosis latency and provenance requirements to every write.",
        outcome: "Higher conflict-resolution accuracy and fewer unnecessary modifications."
      },
      {
        title: "Minimal Repair over Full Memory Rewrite",
        rationale: "Rewriting whole memory records destroys valid history and loses auditability.",
        tradeOff: "Repair logic must reason about record-level dependencies.",
        outcome: "Valid historical information is preserved across conflicts."
      }
    ]
  },

  "applysafe": {
    id: "applysafe",
    title: "ApplySafe — Consent-Bound Application Execution System",
    subtitle: "Version-Bound Consent and Idempotent Application Execution",
    badge: "Consent-Bound Execution",
    description: "Application execution platform that binds user authorization to the exact approved content and disclosures, blocks approval drift at dispatch time, and reconciles uncertain submission outcomes safely.",
    metrics: [
      { label: "Version-Bound", value: "Consent", description: "Authorization tied to exact application content and disclosures" },
      { label: "Dispatch-Time", value: "Validation", description: "Approval drift detected before any submission executes" },
      { label: "Idempotent", value: "Execution", description: "Unsafe retries and duplicate applications prevented" }
    ],
    nodes: [
      {
        id: "application-ui",
        name: "Application Review UI",
        type: "client",
        iconName: "Layout",
        protocol: "HTTPS",
        tech: "React",
        description: "Lets users review the exact application payload and disclosures before granting consent.",
        keyFeatures: ["Content diff preview", "Disclosure review", "Explicit approval capture"]
      },
      {
        id: "execution-api",
        name: "FastAPI Execution Service",
        type: "gateway",
        iconName: "ShieldCheck",
        protocol: "HTTP REST",
        tech: "FastAPI, Python",
        description: "Validates authorization at dispatch time and coordinates submission execution.",
        keyFeatures: ["Approval validation", "Dispatch gating", "Execution state tracking"]
      },
      {
        id: "consent-ledger",
        name: "Versioned Consent Ledger",
        type: "database",
        iconName: "Database",
        protocol: "SQL Pool",
        tech: "PostgreSQL, SQLAlchemy",
        description: "Stores content hashes, approved disclosures, and consent versions for every application.",
        keyFeatures: ["Content hash binding", "Consent version history", "Disclosure audit trail"]
      },
      {
        id: "drift-validator",
        name: "Approval Drift Validator",
        type: "service",
        iconName: "GitCompare",
        protocol: "In-Process Validation",
        tech: "Python",
        description: "Compares the outgoing payload with the approved version and blocks execution on any drift.",
        keyFeatures: ["Payload hash comparison", "Disclosure change detection", "Execution blocking"]
      },
      {
        id: "reconciler",
        name: "Execution Reconciler",
        type: "service",
        iconName: "RefreshCw",
        protocol: "Async Reconciliation",
        tech: "Python, Docker",
        description: "Verifies uncertain submission outcomes and applies idempotent retry rules to avoid duplicate applications.",
        keyFeatures: ["State verification", "Idempotent retries", "Duplicate prevention"]
      }
    ],
    flowSteps: [
      {
        step: 1,
        title: "Consent Capture",
        description: "The user approves a specific application version and personal-data disclosure set.",
        fromNode: "Application Review UI",
        toNode: "FastAPI Execution Service",
        payload: "{ applicationHash, disclosures, consentVersion }"
      },
      {
        step: 2,
        title: "Consent Persistence",
        description: "The approved version and disclosures are recorded in the consent ledger.",
        fromNode: "FastAPI Execution Service",
        toNode: "Versioned Consent Ledger",
        payload: "INSERT consent version with content hash"
      },
      {
        step: 3,
        title: "Dispatch-Time Drift Check",
        description: "Before submission, the outgoing payload is compared against the approved hash and disclosures.",
        fromNode: "FastAPI Execution Service",
        toNode: "Approval Drift Validator",
        payload: "Compare outgoing payload vs approved version"
      },
      {
        step: 4,
        title: "Safe Submission & Reconciliation",
        description: "Valid submissions execute idempotently; uncertain outcomes are verified before any retry.",
        fromNode: "FastAPI Execution Service",
        toNode: "Execution Reconciler",
        payload: "Submission result + reconciliation state"
      }
    ],
    decisions: [
      {
        title: "Version-Bound Consent over One-Time Approval",
        rationale: "Users approve specific content and disclosures; later edits can silently exceed what was authorized.",
        tradeOff: "Every content change requires re-approval and a new consent version.",
        outcome: "No application is submitted outside the approved payload."
      },
      {
        title: "Idempotent Reconciliation over Blind Retries",
        rationale: "Network timeouts create uncertain outcomes; retrying blindly can submit duplicate applications.",
        tradeOff: "Requires durable execution state and verification calls.",
        outcome: "Duplicate applications are prevented after uncertain submissions."
      }
    ]
  },

  "universal-db-migrator": {
    id: "universal-db-migrator",
    title: "Universal DB Migrator",
    subtitle: "Offline-First Cross-Engine Schema & Data Migration Desktop App",
    badge: "Zero Silent Data Loss",
    description: "Multi-module Java 25 & JavaFX 27 desktop application for migrating schemas and data across MySQL, PostgreSQL, and SQLite with immutable fingerprinted plans, bounded streaming, keyset recovery, and L0–L3 validation.",
    metrics: [
      { label: "L0–L3", value: "Verification Tiers", description: "Structural, row counts, chunk checksums, and full value merge-join comparison" },
      { label: "SHA-256", value: "Plan Fingerprints", description: "Deterministic schema and plan hashes that halt execution on endpoint drift" },
      { label: "100%", value: "Offline-First", description: "Self-contained Windows runtime via jlink/jpackage with zero network telemetry" }
    ],
    nodes: [
      {
        id: "javafx-shell",
        name: "JavaFX Desktop Wizard",
        type: "client",
        iconName: "Monitor",
        protocol: "In-Process UI",
        tech: "Java 25, JavaFX 27",
        description: "7-stage guided workflow covering connections, object selection, analysis, mapping review, plan inspection, execution, and validation.",
        keyFeatures: ["Interactive mapping review", "Live batch progress", "JSON/Markdown report export"]
      },
      {
        id: "planner-engine",
        name: "Transformation & Planner",
        type: "service",
        iconName: "GitBranch",
        protocol: "Domain SPI",
        tech: "Java 25, Maven Multi-Module",
        description: "Classifies every column mapping (Exact, Compatible, Lossy, Manual Review, Unsupported) and builds an immutable fingerprinted plan.",
        keyFeatures: ["Dependency-ordered DDL", "Lossy mapping approval gates", "Schema drift detection"]
      },
      {
        id: "connector-spi",
        name: "Connector SPI & SQL Dialects",
        type: "gateway",
        iconName: "Database",
        protocol: "JDBC",
        tech: "MySQL, PostgreSQL, SQLite",
        description: "Pluggable inward-dependency connectors for read-only introspection, dialect quoting, DDL generation, and bounded cursor reads.",
        keyFeatures: ["Session-vault secrets", "TLS downgrade protection", "Normalized metadata model"]
      },
      {
        id: "transfer-recovery",
        name: "Bounded Transfer & Recovery",
        type: "queue",
        iconName: "RefreshCw",
        protocol: "Keyset Streaming",
        tech: "SQLite Local Store",
        description: "Streams rows in bounded batches and persists keyset checkpoints only after each committed batch for safe resume.",
        keyFeatures: ["Post-commit checkpoints", "ABORT / SKIP_EXISTING policies", "Quarantined row isolation"]
      },
      {
        id: "validation-engine",
        name: "L0–L3 Validation Engine",
        type: "service",
        iconName: "ShieldCheck",
        protocol: "Merge-Join Comparison",
        tech: "Java 25, Canonical Digests",
        description: "Normalizes numeric widening, time zones, and JSON key order to reconcile destination tables up to full value-level comparison.",
        keyFeatures: ["L0 structural & L1 counts", "L2 chunk checksums", "L3 full value comparison"]
      }
    ],
    flowSteps: [
      {
        step: 1,
        title: "Read-Only Introspection & Classification",
        description: "Source and target schemas are inspected read-only; every column type mapping is classified with rule provenance.",
        fromNode: "Connector SPI & SQL Dialects",
        toNode: "Transformation & Planner",
        payload: "Normalized SchemaModel + CompatibilityClasses"
      },
      {
        step: 2,
        title: "Immutable Fingerprinted Plan",
        description: "User approves any lossy mappings and locks an ordered migration plan stamped with deterministic SHA-256 fingerprints.",
        fromNode: "JavaFX Desktop Wizard",
        toNode: "Transformation & Planner",
        payload: "Approved Plan + Source/Target SHA-256 Fingerprints"
      },
      {
        step: 3,
        title: "Drift Re-Check & Bounded Streaming",
        description: "Execution re-verifies endpoint fingerprints before copying rows in bounded batches with post-commit keyset checkpoints.",
        fromNode: "Transformation & Planner",
        toNode: "Bounded Transfer & Recovery",
        payload: "Bounded row batches + keyset checkpoint state"
      },
      {
        step: 4,
        title: "L0–L3 Value Reconciliation",
        description: "Destination tables are verified against source data using structural checks, counts, chunk checksums, and value merge-joins.",
        fromNode: "Bounded Transfer & Recovery",
        toNode: "L0–L3 Validation Engine",
        payload: "Redacted JSON/Markdown validation report"
      }
    ],
    decisions: [
      {
        title: "Inward-Dependency Multi-Module Architecture",
        rationale: "Connectors and the JavaFX UI depend on migration-domain and connector-spi, never the reverse.",
        tradeOff: "Requires explicit SPI contracts across 17 Maven modules.",
        outcome: "Clean separation between database dialects, planning rules, transfer recovery, and UI."
      },
      {
        title: "Deterministic Plan Fingerprinting & Post-Commit Checkpoints",
        rationale: "Schema drift or mid-batch crashes during long migrations can silently corrupt or duplicate data.",
        tradeOff: "Requires re-inspection before execution and keyset-ordered tables for resume.",
        outcome: "Execution halts on any endpoint drift and resumes cleanly without duplicate or lost rows."
      }
    ]
  }
};
