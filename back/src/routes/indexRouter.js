const { Router } = require("express");
const indexRouter = Router();
const moviesRouter = require("./moviesRouter");

indexRouter.use("/movies", moviesRouter);

module.exports = indexRouter;
