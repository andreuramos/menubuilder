import express from "express";
import {NotFoundError, ValidationError} from "../menubuilder/errors";

export function errorHandler(
    err: Error,
    req: express.Request,
    res: express.Response,
    next: express.NextFunction,
) {
    if (err instanceof ValidationError) {
        res.status(400).json({error: err.message});
        return;
    }
    if (err instanceof NotFoundError) {
        res.status(404).json({error: err.message});
        return;
    }
    // tslint:disable-next-line:no-console
    console.error(err);
    res.status(500).json({error: "Internal server error"});
}
