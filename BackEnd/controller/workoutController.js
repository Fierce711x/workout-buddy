const Workout = require("../models/workoutModel");
const mongoose = require("mongoose");
// get all workouts
async function getWorkouts(req, res) {
  const user_id = req.user._id;
  const workouts = await Workout.find({ user_id }).sort({ createdAt: -1 });

  res.status(200).json(workouts);
}

// get a single workout
async function getWorkout(req, res) {
  const workoutId = req.params.id;

  if (!mongoose.Types.ObjectId.isValid(workoutId))
    return res.status(404).json({ error: "no such workout" });

  const workout = await Workout.findById(workoutId);
  if (!workout) return res.status(404).json({ error: "no such workout" });

  res.status(200).json(workout);
}

// create a new workout
async function createWorkout(req, res) {
  const { title, load, reps } = req.body;

  let emptyFields = [];

  if (!title) emptyFields.push("title");
  if (!load && load !== 0) emptyFields.push("load");
  if (!reps && reps !== 0) emptyFields.push("reps");

  if (emptyFields.length > 0)
    return res
      .status(400)
      .json({ error: "Please fill in all the fields", emptyFields });

  try {
    const user_id = req.user._id;
    console.log(user_id);
    console.log(req.user);
    const workout = await Workout.create({ title, load, reps, user_id });

    res.status(201).json(workout);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// delete a workout
async function deleteWorkout(req, res) {
  const workoutId = req.params.id;

  if (!mongoose.Types.ObjectId.isValid(workoutId))
    return res.status(400).json({ error: "no such workout" });

  const workout = await Workout.findByIdAndDelete(workoutId);

  if (!workout) return res.status(404).json({ error: "no such workout" });
  res.status(200).json({ msg: "workout deleted" });
}

// update a workout
async function updateWorkout(req, res) {
  const workoutId = req.params.id;

  if (!mongoose.Types.ObjectId.isValid(workoutId))
    return res.status(404).json({ error: "no such workout" });

  const workout = await Workout.findByIdAndUpdate(workoutId, req.body);
  const updatedWorkout = await Workout.findById(workoutId);
  if (!workout) return res.status(404).json({ error: "no such workout" });
  res.status(200).json(updatedWorkout);
}

module.exports = {
  getWorkouts,
  getWorkout,
  createWorkout,
  deleteWorkout,
  updateWorkout,
};
