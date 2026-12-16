// Every fact on this site comes from Adithiya's verified candidate profile.
// Do not add metrics, titles or dates that are not in that profile.

export type Project = {
  title: string;
  subtitle: string;
  problem?: string;
  bullets: string[];
  tags: string[];
  repo?: string;
  video?: { src: string; poster: string; caption: string };
};

export type Note = {
  title: string;
  date: string;
  url?: string;
};

export const portfolio = {
  name: "Adithiya Srinivasan",
  title: "Software Engineer",
  positioning:
    "I make shipping software safe and boring: pipelines, release gates and AWS/Azure delivery, for code written by people and by AI.",
  email: "adithiya.srinivasan99@gmail.com",
  phone: "+1 (909) 665-5990",
  location: "New Jersey (NYC metro)",
  linkedin: "https://www.linkedin.com/in/adithiya-srinivasan",
  github: "https://github.com/AdithiyaS",

  about:
    "Software engineer with 5 years of experience building backend services, APIs and full-stack apps in Java/Spring Boot, C#/.NET and TypeScript on AWS and Azure. At Dimension Consulting I deliver AI-agent features end to end and deploy them to AWS ECS and S3 behind CloudFront. At Guardian Life I migrated legacy WCF services to .NET Core REST APIs and owned an AWS data-handling service from design through production support. On my own time I build LaunchPad, a release gate that blocks a deploy until every readiness check has proof.",

  skills: {
    Languages: ["Java", "C#", "TypeScript", "Python", "C++", "SQL"],
    "Backend & Web": ["Spring Boot", ".NET Core", "Node.js", "REST APIs", "WebSockets", "React", "Angular"],
    Data: ["PostgreSQL", "SQL Server", "Oracle", "Redis", "Flyway"],
    "Cloud & Delivery": [
      "AWS (ECS, Lambda, SQS, S3, CloudFront, API Gateway, Cognito)",
      "Azure (AKS, Key Vault)",
      "Docker",
      "Kubernetes",
      "Helm",
      "Terraform",
      "GitHub Actions",
    ],
    "Observability & Testing": ["Prometheus", "Micrometer", "Datadog", "JUnit", "Testcontainers", "Vitest", "k6"],
    AI: ["LLM and agent API integration", "AI-assisted development (Claude Code)"],
    "Embedded & 3D": ["Embedded C", "FreeRTOS", "CAN", "USART", "Unreal Engine 5 (C++, Slate)"],
  } as Record<string, string[]>,

  experience: [
    {
      role: "Software Engineer",
      company: "Dimension Consulting Inc.",
      period: "Jul 2026 — Present",
      location: "New Jersey",
      highlights: [
        "Delivered a client-facing AI job import feature end to end, from first demo to soft launch, integrating an Angular 18/NgRx frontend with Python agent APIs.",
        "Designed DimConGPT, a reusable real-time AI chat component over WebSockets that embeds in any internal app and authenticates with Cognito-issued tokens or the host app's JWTs.",
        "Built a React entitlement management interface (roles, users, permissions) with multi-permission validation for an agent-backed product.",
        "Deployed backend services as Docker images on AWS ECS and the Angular frontend on S3 behind CloudFront.",
        "Root-caused backend mapping-validation and certificate-trust (TLS) failures and shipped fixes that unblocked QA from completing the full workflow.",
      ],
    },
    {
      role: "Software Engineer (Research Assistant)",
      company: "California State University, San Bernardino",
      period: "Sep 2025 — Jun 2026",
      location: "San Bernardino, CA",
      highlights: [
        "Built C++ tooling in Unreal Engine 5 to visualize photogrammetry terrain and ArcGIS spatial datasets for an archaeological research project.",
        "Built CSV/GIS data ingestion pipelines that kept data processing separate from the visualization layer.",
      ],
    },
    {
      role: "Graduate Student Assistant",
      company: "California State University, San Bernardino",
      period: "Jun 2024 — May 2025",
      location: "San Bernardino, CA",
      highlights: [
        "Built Oracle-integrated event registration and scheduling modules in React and Node.js for students.",
        "Migrated records from Excel into normalized SQL tables, improving data accuracy and maintainability.",
      ],
    },
    {
      role: "Software Engineer",
      company: "Guardian Life",
      period: "Oct 2019 — Sep 2022",
      location: "Chennai, India",
      highlights: [
        "Migrated legacy WCF services to RESTful .NET Core APIs for an employee benefits platform used by large US employers.",
        "Built cloud-native microservices on AWS (Lambda, S3, API Gateway), including a Data Handler service I owned end to end, from design through production support, that replaced a manual data-processing step.",
        "Moved slow work onto SQS queues for asynchronous processing and generated Excel reports on demand from serverless functions.",
        "Used Dapper for data access and SwaggerHub for API-first design, with unit tests covering API business logic.",
        "Built a transport management app (.NET Core, Angular, SQL Server) that replaced a largely manual operations process.",
        "Developed a time management application that began as a training project and was adopted as a full internal tool.",
      ],
    },
  ],

  projects: [
    {
      title: "LaunchPad",
      subtitle: "Production readiness as code",
      problem:
        "A release checklist can be green and still be wrong, because the code changed after someone signed off.",
      bullets: [
        "A TypeScript GitHub Action blocks a deploy unless every required gate has linked evidence or a recorded N/A reason.",
        "A Spring Boot readiness API on PostgreSQL and a React board show each app's gate status across environments.",
        "Each image is built once with an SBOM and provenance, then the same digest is promoted to production behind an approval gate; Trivy caught a critical base-image CVE on the first CI run, patched before merge.",
      ],
      tags: ["Java 21", "Spring Boot", "TypeScript", "React", "PostgreSQL", "GitHub Actions", "Helm", "Terraform", "Azure AKS"],
      repo: "https://github.com/AdithiyaS/LaunchPad",
      video: {
        src: "/media/launchpad-demo.mp4",
        poster: "/media/launchpad-demo-poster.jpg",
        caption: "58-second demo: a sign-off reopens when the code behind it changes, and the deploy is blocked until it is proven again. Captions are in the video.",
      },
    },
    {
      title: "CarSearch",
      subtitle: "Vehicle Marketplace Search Platform",
      bullets: [
        "Multi-filter vehicle search with the JPA Specification pattern and Redis caching with per-cache TTLs.",
        "Listing lifecycle events published asynchronously to AWS SQS, so API latency stays independent of downstream processing.",
        "Hash-based A/B experiment framework, plus observability with Spring Actuator, Micrometer and Prometheus.",
        "React TypeScript frontend whose interfaces mirror the Java DTOs; full stack containerized with docker-compose.",
      ],
      tags: ["Java 21", "Spring Boot", "React", "TypeScript", "PostgreSQL", "Redis", "AWS SQS", "Prometheus", "Docker"],
      repo: "https://github.com/AdithiyaS/carsearch",
    },
    {
      title: "Workation",
      subtitle: "Travel Package Price Prediction Platform",
      bullets: [
        "Linear Regression and XGBoost models with feature engineering and EDA on real-world travel package data.",
        "An OpenAI GPT model behind a Flask API for personalized travel cost estimates, containerized with Docker and surfaced in a React frontend.",
      ],
      tags: ["Python", "XGBoost", "Flask", "OpenAI API", "Docker", "React"],
      repo: "https://github.com/AdithiyaS/workation",
    },
    {
      title: "Fintastic Division",
      subtitle: "Educational Math Game · CSUSB",
      bullets: [
        "Math puzzle game backed by REST APIs and deployed with WebGL for cross-platform browser access.",
        "Cloud integration and Agile project delivery managed through Azure DevOps.",
      ],
      tags: ["C#", "SQL", "REST APIs", "WebGL", "Azure DevOps"],
      repo: "https://github.com/AdithiyaS/Fin-tastic_Division",
    },
    {
      title: "Motor Error Detection",
      subtitle: "Real-Time Embedded System · C-DAC, 2019",
      bullets: [
        "IR sensor-based anomaly detection on FreeRTOS with CAN/USART communication and fail-safe trigger logic for real-time motor monitoring.",
      ],
      tags: ["Embedded C/C++", "FreeRTOS", "CAN", "USART", "IR sensors"],
    },
  ] as Project[],

  // LinkedIn posts, newest first. Add the URL once a post is live; entries without one show as "coming soon".
  notes: [
    {
      title: "LaunchPad: a release gate that reopens sign-offs when the code changes",
      date: "Dec 2026",
    },
  ] as Note[],

  education: [
    {
      degree: "M.S. Computer Science",
      institution: "California State University, San Bernardino",
      period: "Aug 2023 — May 2025",
      gpa: "3.73 / 4.0",
      courses: [
        "Distributed Systems",
        "Analysis of Algorithms",
        "Advanced Operating Systems",
        "Database Systems",
        "Machine Learning",
      ],
    },
    {
      degree: "PG Diploma, Embedded Systems Design",
      institution: "C-DAC, Bengaluru",
      period: "2019",
      courses: [],
    },
    {
      degree: "B.Tech. Electrical and Electronics Engineering",
      institution: "SRM Institute of Science and Technology, Chennai",
      period: "2014 — 2018",
      gpa: "8.9 / 10",
      courses: [],
    },
  ] as { degree: string; institution: string; period: string; gpa?: string; courses: string[] }[],
};
