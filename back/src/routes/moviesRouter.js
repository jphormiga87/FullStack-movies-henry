const { Router } = require("express");
const { getAllMovies } = require("../controllers/moviesController");
const { addMovie } = require("../services/moviesServices");

const moviesRouter = Router();

moviesRouter.get("/", getAllMovies);
moviesRouter.post("/", addMovie);

module.exports = moviesRouter;
