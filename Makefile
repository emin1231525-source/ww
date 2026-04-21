.PHONY: up down build logs shell-backend shell-db migrate seed test

up:
	docker-compose up -d

down:
	docker-compose down

build:
	docker-compose build

logs:
	docker-compose logs -f

shell-backend:
	docker-compose exec backend sh

shell-db:
	docker-compose exec postgres psql -U railops -d railops

migrate:
	docker-compose exec backend npm run migration:run

seed:
	docker-compose exec backend npm run seed

test-backend:
	cd backend && npm run test

test-frontend:
	cd frontend && npm run test

test-ai:
	cd ai-services && pytest

lint:
	cd backend && npm run lint
	cd frontend && npm run lint

dev-backend:
	cd backend && npm run start:dev

dev-frontend:
	cd frontend && npm run dev

dev-ai:
	cd ai-services && uvicorn main:app --reload --port 8000
