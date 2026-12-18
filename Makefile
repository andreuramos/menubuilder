COMPOSE := docker-compose
RUN := $(COMPOSE) run --rm app

.PHONY: build-img up down logs watch test lint shell migrate cli

build-img:
	$(COMPOSE) build

up:
	$(COMPOSE) up -d
	@echo "API listening on http://localhost:3000"

down:
	$(COMPOSE) down

logs:
	$(COMPOSE) logs -f app

watch:
	$(RUN) npm run watch

test:
	$(COMPOSE) run --rm --no-deps app npm test

lint:
	$(COMPOSE) run --rm --no-deps app npm run lint

shell:
	$(RUN) sh

migrate:
	$(RUN) npm run typeorm migration:run

# usage: make cli cmd="generate"  |  make cli cmd="add carne Lentejas"
cli:
	$(RUN) sh -c "npm run build --silent && npm run --silent $(cmd)"
