import {getConnection} from "typeorm";
import {initializeDB} from "../../database/db";
import {DomainError} from "../../menubuilder/errors";

/**
 * Runs a cli command with a database connection, closing it afterwards
 * and reporting failures through the exit code.
 */
export function runCommand(command: (args: string[]) => Promise<void>): void {
    initializeDB()
        .then(() => command(process.argv.slice(2)))
        .then(() => getConnection().close())
        .catch((err) => {
            // tslint:disable-next-line:no-console
            console.error(err instanceof DomainError ? "Error: " + err.message : err);
            process.exitCode = 1;
            return getConnection().close().catch(() => undefined);
        });
}
