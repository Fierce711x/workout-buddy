import { useEffect } from "react";
import WorkoutDetails from "../components/workoutDetails";
import WorkoutForm from "../components/WorkoutForm";
import useWorkoutContext from "../hooks/useContext";
import useAuthContext from "../hooks/useAuthContext";
const Home = () => {
  const { workouts, dispatch } = useWorkoutContext();
  const { user } = useAuthContext();
  console.log(user);
  useEffect(() => {
    const dataFetch = async () => {
      const respond = await fetch("/api/workouts", {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      console.log(respond);
      const data = await respond.json();
      if (respond.ok) {
        dispatch({ type: "SET_WORKOUTS", payload: data });
      }
    };
    if (user) {
      dataFetch();
    }
  }, [dispatch, user]);
  return (
    <div className="home">
      <div className="workouts">
        {workouts &&
          workouts.map((workout) => {
            return <WorkoutDetails key={workout._id} workout={workout} />;
          })}
      </div>
      <WorkoutForm />
    </div>
  );
};

export default Home;
