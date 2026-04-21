# RailOps - Enterprise Railway Operations Management System
## Eisenbahndienstleistungssystem

RailOps is a comprehensive enterprise system for German railway services companies, managing employees, certifications, shift scheduling, order management, and AI-powered operations.

## Architecture

- **Backend**: NestJS (TypeScript) - REST API on port 4000
- **Frontend**: Next.js 14 (TypeScript) - Web UI on port 3000
- **AI Services**: FastAPI (Python) - AI/ML processing on port 8000
- **Database**: PostgreSQL 16
- **Cache**: Redis 7
- **Storage**: MinIO (S3-compatible)
- **Search**: OpenSearch 2.11

## Quick Start

```bash
# Copy and configure environment
cp .env.example .env

# Start all services
make up

# Run database migrations
make migrate

# Seed initial data
make seed
```

## Development

```bash
# Backend development
make dev-backend

# Frontend development
make dev-frontend

# AI services development
make dev-ai
```

## Services

| Service       | URL                          |
|---------------|------------------------------|
| Frontend      | http://localhost:3000        |
| Backend API   | http://localhost:4000/api/v1 |
| Swagger Docs  | http://localhost:4000/api/docs |
| AI Services   | http://localhost:8000        |
| MinIO Console | http://localhost:9001        |
| OpenSearch    | http://localhost:9200        |

## Testing

```bash
make test-backend
make test-frontend
make test-ai
```
