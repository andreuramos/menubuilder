# Database

## Engine

`postgres` with the `typeorm` ORM and migrations engine. Connection settings come from the
`DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD` and `DB_NAME` environment variables
(see `docker-compose.yml`).

Pending migrations run automatically when the app (or a cli command) connects.

## Create a migration

` > make shell` and then ` > npm run typeorm migration:create -- -n MigrationName`

https://typeorm.io/#/migrations/creating-a-new-migration

## Run migrations manually

 ` > make migrate`

## Rollback
 ` > make shell` and then ` > npm run typeorm migration:revert`
