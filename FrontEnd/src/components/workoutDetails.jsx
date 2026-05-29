import useWorkoutContext from "../hooks/useContext";
import useAuthContext from "../hooks/useAuthContext";
import EditForm from "./editForm";
import formatDistanceToNow from "date-fns/formatDistanceToNow";
import { useState } from "react";
export default function WorkoutDetails({ workout }) {
  const { dispatch } = useWorkoutContext();
  const { user } = useAuthContext();
  const [showForm, setShowForm] = useState(false);
  async function handleDelete(e) {
    if (!user) {
      return;
    }
    const response = await fetch("api/workouts/" + workout._id, {
      method: "DELETE",
      Authorization: `Bearer ${user.token}`,
    });
    if (response.ok) dispatch({ type: "DELETE_WORKOUT", payload: workout._id });
  }

  return (
    <div className="workout-details">
      <h4>{workout.title}</h4>
      <p>
        <strong>Load (kg):</strong>
        {workout.load}
      </p>
      <p>
        <strong>Reps:</strong>
        {workout.reps}
      </p>
      <p>
        {formatDistanceToNow(new Date(workout.createdAt), { addSuffix: true })}
      </p>
      <span onClick={handleDelete} className="material-symbols-outlined icon">
        delete
      </span>
      <span
        className="edit"
        onClick={() => {
          if (showForm) {
            setShowForm(false);
          } else {
            setShowForm(true);
          }
        }}>
        Edit
      </span>
      {showForm && <EditForm showFunc={setShowForm} workout={workout} />}
    </div>
  );
}
