import { WorkoutsContext } from "../context/WorkoutContext";
import { useContext } from "react";
export default function useWorkoutContext() {
  const context = useContext(WorkoutsContext);
  if (!context) {
    throw Error("not good context");
  }
  return context;
}
