import bodyParser from "body-parser";
import express from "express";
import fs from "fs";
import path from "path";
import {errorHandler} from "./controllers/errorHandler";
import {initializeDB} from "./database/db";
import {routes} from "./routes";

const port = parseInt(process.env.PORT || "3000", 10);

async function main() {
    await initializeDB();

    const app = express();
    app.use(bodyParser.json());
    app.use(bodyParser.urlencoded({extended: true}));
    const frontend = path.join(__dirname, "..", "frontend", "dist");
    if (fs.existsSync(frontend)) {
        app.use(express.static(frontend));
    }
    const api = routes();
    app.use("/api", api);
    app.use(api); // unprefixed paths kept for backwards compatibility
    app.use(errorHandler);

    app.listen(port, () => {
        // tslint:disable-next-line:no-console
        console.log(`server is listening on ${port}`);
    });
}

main().catch((err) => {
    // tslint:disable-next-line:no-console
    console.error(err);
    process.exit(1);
});
