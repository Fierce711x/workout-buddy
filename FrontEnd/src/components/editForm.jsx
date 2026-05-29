import { useState } from "react";
import useAuthContext from "../hooks/useAuthContext";
import useWorkoutContext from "../hooks/useContext";

export default function EditForm({ showFunc, workout }) {
  const { workouts, dispatch } = useWorkoutContext();
  const [title, setTitle] = useState("");
  const [load, setLoad] = useState("");
  const [reps, setReps] = useState("");
  const { user } = useAuthContext();
  async function handleSubmit(e) {
    e.preventDefault();
    const newTitle = title ? title : workout.title;
    const newLoad = load ? load : workout.load;
    const newReps = reps ? reps : workout.reps;
    const newWorkout = { title: newTitle, load: newLoad, reps: newReps };
    const respond = await fetch("/api/workouts/" + workout._id, {
      method: "PATCH",
      headers: {
        authorization: "Bearer " + user.token,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newWorkout),
    });
    const updatedWorkout = await respond.json();
    dispatch({
      type: "UPDATE_WORKOUT",
      payload: updatedWorkout,
    });
    showFunc(false);
  }
  return (
    <form className="update" onSubmit={handleSubmit}>
      <h3>Edit workout</h3>
      <label htmlFor="title">Excersize Title:</label>
      <input
        type="text"
        id="title"
        onChange={(e) => setTitle(e.target.value)}
        value={title}
      />
      <label htmlFor="load">Load (in kg):</label>
      <input
        type="number"
        id="load"
        onChange={(e) => setLoad(e.target.value)}
        value={load}
      />
      <label htmlFor="reps">Reps:</label>
      <input
        type="number"
        id="reps"
        onChange={(e) => setReps(e.target.value)}
        value={reps}
      />
      <button type="submit">Update Workout</button>
    </form>
  );
}
