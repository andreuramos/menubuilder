import express from "express";

type AsyncRoute = (req: express.Request, res: express.Response) => Promise<void>;

/**
 * Forwards rejected promises to express' error middleware.
 */
export function asyncHandler(route: AsyncRoute): express.RequestHandler {
    return (req, res, next) => {
        route(req, res).catch(next);
    };
}
