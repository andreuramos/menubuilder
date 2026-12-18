# menubuilder
node api to build a weekly menu and the grocery list for it

Each weekday of the current [ISO week](https://en.wikipedia.org/wiki/ISO_week_date) gets a random dish of a fixed category:

| monday  | tuesday | wednesday | thursday | friday  |
|---------|---------|-----------|----------|---------|
| pescado | carne   | legumbre  | pasta    | verdura |

Dishes can also be `especial` (not used by the menu generator yet). Every dish has a list of
ingredients (`name`, `quantity`, `unit`); the grocery list adds up the ingredients of the week's dishes,
grouped by name and unit.

## Requirements

Docker and docker-compose. Everything (node, postgres) runs in containers.

## Usage

```
make build-img   # build the app image
make up          # start api (http://localhost:3000) and postgres
make logs        # follow api logs
make down        # stop everything
```

Migrations run automatically when the app connects to the database. Postgres is published
on host port `5442` (override it with `DB_HOST_PORT`).

## Test & lint
```
make test
make lint
```

## cli
`make cli cmd="<command>"`, where command is one of:

* `help`: list cli commands
* `add <category> <name>`: adds a dish to the database, e.g. `make cli cmd="add pasta Espaguetis carbonara"`
* `generate`: generates the menu for the current week
* `groceries`: prints the grocery list of the current week

## API Endpoints

Bodies can be sent as JSON or form-urlencoded. Errors are returned as `{"error": "..."}`
with status `400` (invalid input) or `404` (not found).

* GET `/menu`: returns current week menu
* POST `/menu`: (re)generates menu for the current week
* PUT `/menu/replace/{slot}`: replaces the dish of a weekday (`monday`..`friday`) with another one of the same category
* GET `/menu/groceries`: grocery list for the current week menu
* GET `/dish`: lists all dishes with their ingredients
* GET `/dish/{id}`: returns a dish
* POST `/dish`: creates a dish
  ```json
  {"name": "Tortilla", "category": "especial", "ingredients": [{"name": "huevo", "quantity": 6}, {"name": "patata", "quantity": 500, "unit": "g"}]}
  ```
* PUT `/dish/{id}/ingredients`: replaces the ingredients of a dish, body `{"ingredients": [...]}`

`unit` is optional and defaults to `unit`. Full examples in `menubuilder.postman_collection.json`.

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
