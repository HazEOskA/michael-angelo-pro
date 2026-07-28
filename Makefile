.PHONY: build test run-all check clean docker-build docker-up docker-down

build:
	npm run build

test:
	npm run lint
	npm test

run-all:
	npm run dev

check:
	npm run lint

clean:
	rm -rf dist node_modules/.vite

# Container workflow. SESSION_SECRET must be set (compose refuses to start
# without it); put it in a local .env alongside compose.yaml.
docker-build:
	docker compose build

docker-up:
	docker compose up -d

docker-down:
	docker compose down
