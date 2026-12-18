COMPOSE := docker-compose
RUN := $(COMPOSE) run --rm app

.PHONY: build-img up down logs watch test lint shell migrate cli test-front build-front

build-img:
	$(COMPOSE) build

up:
	$(COMPOSE) up -d
	@echo "API listening on http://localhost:3000"
	@echo "Frontend (dev server) on http://localhost:5180"

down:
	$(COMPOSE) down

logs:
	$(COMPOSE) logs -f app

watch:
	$(RUN) npm run watch

test:
	$(COMPOSE) run --rm --no-deps app npm test

test-front:
	$(COMPOSE) run --rm --no-deps front npm test

build-front:
	$(COMPOSE) run --rm --no-deps front npm run build

lint:
	$(COMPOSE) run --rm --no-deps app npm run lint

shell:
	$(RUN) sh

migrate:
	$(RUN) npm run typeorm migration:run

# usage: make cli cmd="generate"  |  make cli cmd="add carne Lentejas"
cli:
	$(RUN) sh -c "npm run build --silent && npm run --silent $(cmd)"
