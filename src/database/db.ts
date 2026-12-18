import "reflect-metadata";
import {createConnection} from "typeorm";
import {databaseConfig} from "./config";

export async function initializeDB(): Promise<void> {
    await createConnection(databaseConfig());
}
