.PHONY: build test run-all check clean

build:
	npm run build

test:
	npm run lint

run-all:
	npm run dev

check:
	npm run lint

clean:
	rm -rf dist node_modules/.vite
