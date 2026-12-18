# menubuilder
Builds a weekly menu from your dishes and the grocery list for it: a node api with a react frontend.

Each weekday of the current [ISO week](https://en.wikipedia.org/wiki/ISO_week_date) gets a random dish of a fixed category:

| monday  | tuesday | wednesday | thursday | friday  |
|---------|---------|-----------|----------|---------|
| pescado | carne   | legumbre  | pasta    | verdura |

Dishes can also be `especial` (not used by the menu generator yet). Every dish has a recipe and a list of
ingredients (`name`, `quantity`, `unit`); the grocery list adds up the ingredients of the week's dishes,
grouped by name and unit.

## Frontend

A react + typescript app (vite) in `frontend/` with three sections:

* **Menu**: the current week; generate it, swap the dish of a day, read the recipes.
* **Groceries**: checklist for the week (ticks are remembered in the browser) that can be copied to the clipboard.
* **Dishes**: browse, search and filter dishes; create and edit them with their ingredients and recipe.

In development it runs on its own vite dev server with hot reload, proxying `/api` to the api container.
The production image (`Dockerfile`) builds the bundle and the api serves it at `/`.

## Requirements

Docker and docker-compose. Everything (node, postgres) runs in containers.

## Usage

```
make build-img   # build the app image
make up          # start frontend (http://localhost:5180), api (http://localhost:3000) and postgres
make logs        # follow api logs
make down        # stop everything
```

Migrations run automatically when the app connects to the database. Postgres is published
on host port `5442` and the frontend dev server on `5180` (override them with `DB_HOST_PORT` and
`FRONT_HOST_PORT`).

## Test & lint
```
make test         # api tests (jest)
make lint         # api lint (tslint)
make test-front   # frontend tests (vitest + testing-library)
make build-front  # typecheck and build the frontend bundle
```

## cli
`make cli cmd="<command>"`, where command is one of:

* `help`: list cli commands
* `add <category> <name>`: adds a dish to the database, e.g. `make cli cmd="add pasta Espaguetis carbonara"`
* `generate`: generates the menu for the current week
* `groceries`: prints the grocery list of the current week

## API Endpoints

Every endpoint is available under `/api` (used by the frontend) and, for backwards compatibility,
without prefix. Bodies can be sent as JSON or form-urlencoded. Errors are returned as `{"error": "..."}`
with status `400` (invalid input) or `404` (not found).

* GET `/menu`: returns current week menu
* POST `/menu`: (re)generates menu for the current week
* PUT `/menu/replace/{slot}`: replaces the dish of a weekday (`monday`..`friday`) with another one of the same category
* GET `/menu/groceries`: grocery list for the current week menu
* GET `/dish`: lists all dishes with their ingredients
* GET `/dish/{id}`: returns a dish
* POST `/dish`: creates a dish
  ```json
  {
    "name": "Tortilla",
    "category": "especial",
    "ingredients": [{"name": "huevo", "quantity": 6}, {"name": "patata", "quantity": 500, "unit": "g"}],
    "recipe": "Freír las patatas, batir los huevos y cuajar."
  }
  ```
* PUT `/dish/{id}`: replaces name, category, ingredients and recipe of a dish (same body as POST)
* PUT `/dish/{id}/ingredients`: replaces only the ingredients of a dish, body `{"ingredients": [...]}`
* GET `/categories`: valid dish categories

`unit` is optional and defaults to `unit`; `ingredients` and `recipe` are optional. Full examples in `menubuilder.postman_collection.json`.

### Example grocery list
```json
{
  "year": 2026,
  "weekNumber": 51,
  "items": [
    {"name": "aceite", "quantity": 0.15, "unit": "l", "dishes": ["Lubina", "Pisto"]},
    {"name": "patata", "quantity": 400, "unit": "g", "dishes": ["Lubina"]}
  ]
}
```
