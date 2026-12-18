// Used by the typeorm CLI (`npm run typeorm ...`), which runs on TypeScript sources.
module.exports = {
    type: "postgres",
    host: process.env.DB_HOST || "localhost",
    port: parseInt(process.env.DB_PORT || "5432", 10),
    username: process.env.DB_USER || "menubuilder",
    password: process.env.DB_PASSWORD || "menubuilder",
    database: process.env.DB_NAME || "menubuilder",
    migrationsTableName: "typeorm_migrations",
    migrations: ["src/database/migrations/*.ts"],
    cli: {
        migrationsDir: "src/database/migrations",
    },
};
