import bodyParser from "body-parser";
import express from "express";
import {errorHandler} from "./controllers/errorHandler";
import {initializeDB} from "./database/db";
import {routes} from "./routes";

const port = parseInt(process.env.PORT || "3000", 10);

async function main() {
    await initializeDB();

    const app = express();
    app.use(bodyParser.json());
    app.use(bodyParser.urlencoded({extended: true}));
    app.get("/", (req, res) => {
        res.send("Ratamahatta"); // TODO: serve the front here
    });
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
