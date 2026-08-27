# CropShip Microservices Platform

[![NestJS](https://img.shields.io/badge/NestJS-10.x-E0234E?logo=nestjs)](https://nestjs.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![gRPC](https://img.shields.io/badge/gRPC-Framework-244c5a?logo=grpc)](https://grpc.io/)
[![Apache Kafka](https://img.shields.io/badge/Apache_Kafka-Event_Broker-231F20?logo=apachekafka)](https://kafka.apache.org/)
[![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker)](https://www.docker.com/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

A high-performance, enterprise-grade distributed microservices architecture built with **NestJS**, **TypeScript**, **gRPC**, and **Apache Kafka**. The platform follows Domain-Driven Design (DDD), Transactional Outbox patterns, and Clean Architecture principles to ensure scalability, fault tolerance, and modularity.

---

## 🏗 System Architecture

```
                       ┌──────────────────────┐
                       │     API Gateway      │
                       │   (REST / HTTP Server)│
                       └──────────┬───────────┘
                                  │
                  ┌───────────────┴───────────────┐
                  ▼ (gRPC / RxJS Inter-Service)   ▼
    ┌───────────────────────────┐   ┌───────────────────────────┐
    │       Auth Service        │   │       User Service        │
    │  (JWT Security & Outbox)  │   │     (Profiles & Roles)    │
    └─────────────┬─────────────┘   └─────────────┬─────────────┘
                  │                               │
                  └───────────────┬───────────────┘
                                  ▼
                     ┌─────────────────────────┐
                     │   Apache Kafka Broker   │ (Async Events)
                     └────────────┬────────────┘
                                  │
     ┌────────────────────────────┼────────────────────────────┐
     ▼                            ▼                            ▼
┌───────────────┐          ┌───────────────┐          ┌───────────────┐
│ Catalog Service│         │ Order Service │          │Payment Service│
└───────────────┘          └───────────────┘          └───────────────┘
```

---

## 📦 Microservices Directory

| Service | Primary Responsibility | Database / Storage | Communication |
| :--- | :--- | :--- | :--- |
| **`api-gateway`** | Entry point for client REST requests, rate limiting & gRPC proxying | Cache (Redis) | HTTP / gRPC Client |
| **`auth-service`** | Authentication, JWT token lifecycle, security aggregates | PostgreSQL (`:5430`) | gRPC & Kafka |
| **`user-service`** | User management, user devices, admin user actions | PostgreSQL (`:5431`) | gRPC & Kafka |
| **`catalog-product-service`** | Product catalog, categories, product search & inventory | PostgreSQL (`:5432`) | gRPC & Kafka |
| **`order-service`** | Shopping cart, order processing, delivery options & refunds | PostgreSQL (`:5433`) | gRPC & Kafka |
| **`payment-service`** | Payment transaction processing & idempotency management | PostgreSQL (`:5434`) | gRPC & Kafka |
| **`customer-service`** | Customer profiles, address management | PostgreSQL (`:5435`) | gRPC & Kafka |
| **`logistics-service`** | Delivery logistics, driver dispatching, real-time location | PostgreSQL (`:5436`) | gRPC & Kafka |
| **`supplier-service`** | Supplier management, inventory supply & dispatching | PostgreSQL (`:5437`) | gRPC & Kafka |
| **`promotion-service`** | Promo codes, discount campaigns, ad carousels | PostgreSQL (`:5438`) | gRPC & Kafka |
| **`admin-service`** | Platform administration, case management, system audit | PostgreSQL (`:5439`) | gRPC & Kafka |
| **`notification-service`** | Push notifications, SMS, WhatsApp webhooks & dispatching | MongoDB (`:27017`) | gRPC & Kafka |
| **`audit-service`** | Immutable system-wide audit logging | MongoDB (`:27018`) | gRPC & Kafka |
| **`search-service`** | Search history, stock alerts & product indexing | MongoDB (`:27019`) | gRPC & Kafka |
| **`shared`** | Shared Proto definitions, DTOs, domain contracts & utilities | — | Internal Module |

---

## 🚀 Tech Stack & Infrastructure

- **Framework**: [NestJS](https://nestjs.com/) (Node.js TypeScript)
- **Inter-Service Communication**: [gRPC](https://grpc.io/) (`@grpc/grpc-js`, `@grpc/proto-loader`)
- **Event-Driven Messaging**: [Apache Kafka](https://kafka.apache.org/) (`kafkajs`) with Zookeeper
- **Relational Databases**: [PostgreSQL 16](https://www.postgresql.org/) managed with [Prisma ORM](https://www.prisma.io/)
- **NoSQL Databases**: [MongoDB 7.0](https://www.mongodb.com/) managed with [Mongoose](https://mongoosejs.com/)
- **Caching & Idempotency**: [Redis 7](https://redis.io/) (`ioredis`)
- **Containerization**: [Docker](https://www.docker.com/) & Docker Compose

---

## 🛠 Getting Started

### Prerequisites

Ensure you have the following installed on your local environment:
- **Node.js** `>= 20.x`
- **npm** `>= 10.x`
- **Docker Desktop** & **Docker Compose** `>= 2.x`

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/cropship-microservices.git
cd cropship-microservices
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Setup Environment Variables

Copy the template `.env.example` to `.env`:

```bash
cp .env.example .env
```

### 4. Start Infrastructure via Docker Compose

Spin up all PostgreSQL instances, MongoDB databases, Redis, Zookeeper, and Kafka:

```bash
docker-compose up -d
```

To verify running containers:

```bash
docker-compose ps
```

---

## ⚡ Running Services

You can start individual microservices using NPM scripts defined in `package.json`:

```bash
# Start API Gateway
npm run start:gateway

# Start Core Services
npm run start:auth
npm run start:user
npm run start:product
npm run start:order
npm run start:payment
npm run start:customer
npm run start:logistics
npm run start:supplier
npm run start:promotion
npm run start:admin
npm run start:notification
npm run start:audit
npm run start:search
```

---

## 🔄 Protobuf & DTO Code Generation Pipeline

The architecture strictly follows the rule: **DTOs in `@shared/dtos` are the single source of truth**, and Protobuf (`.proto`) files are automatically generated build artifacts.

### Rules & Workflow

1. **DTOs as Source of Truth**: All data contracts live in `@shared/dtos/<domain>`.
2. **Never Hand-Edit Protos**: `.proto` files in `shared/proto/generated/` are emitted by the generator.
3. **Regenerate on DTO Changes**:
   ```bash
   npm run proto:generate
   ```
4. **CI Guardrail**:
   ```bash
   npm run proto:check
   ```
   CI will fail if any DTO was modified without committing the regenerated `.proto` file.

---

## 📁 Repository Directory Structure

```
microservices/
├── api-gateway/            # REST API Gateway (HTTP Entrypoint)
├── auth-service/           # Authentication & Security Microservice
├── user-service/           # User Management Microservice
├── catalog-product-service/# Product Catalog & Inventory Service
├── order-service/          # Cart & Order Processing Service
├── payment-service/        # Payment Processing Service
├── customer-service/       # Customer Management Service
├── logistics-service/      # Delivery & Driver Management Service
├── supplier-service/       # Supplier Management Service
├── promotion-service/      # Promotions, Codes & Campaigns Service
├── admin-service/          # Admin Portal & Case Management Service
├── notification-service/   # Push, SMS & WhatsApp Dispatch Service
├── audit-service/          # Audit Log Trail Service
├── search-service/         # Search & Alert Service
├── shared/                 # Shared Protos, DTO Contracts & Libraries
├── docker-compose.yml      # Infrastructure Container Configurations
├── package.json            # Root Dependencies & Build Scripts
└── README.md               # Project Documentation
```

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
