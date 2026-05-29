const express = require("express");
const requireAuth = require("../middleware/requireAuth");
const Router = express.Router();
const {
  getWorkouts,
  getWorkout,
  createWorkout,
  deleteWorkout,
  updateWorkout,
} = require("../controller/workoutController");

// require auth for all

Router.use(requireAuth);

// GET all workouts

Router.get("/", getWorkouts);

// GET workout with id
Router.get("/:id", getWorkout);
// POST a new workout

Router.post("/", createWorkout);
// DELETE a workout

Router.delete("/:id", deleteWorkout);
// UPDATE a workout

Router.patch("/:id", updateWorkout);

module.exports = Router;
