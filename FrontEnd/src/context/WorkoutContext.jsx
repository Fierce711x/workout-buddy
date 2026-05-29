import { createContext, useReducer } from "react";
export const WorkoutsContext = createContext();

export function workoutsReducer(state, action) {
  switch (action.type) {
    case "SET_WORKOUTS":
      return { workouts: action.payload };
    case "CREATE_WORKOUT":
      return {
        workouts: [action.payload, ...state.workouts],
      };
    case "DELETE_WORKOUT":
      return {
        workouts: state.workouts.filter(
          (workout) => workout._id !== action.payload
        ),
      };
    case "UPDATE_WORKOUT":
      return {
        workouts: [
          ...state.workouts.filter(
            (workout) => workout._id !== action.payload._id
          ),
          action.payload,
        ].sort((a, b) => {
          const date1 = new Date(a.createdAt);
          const date2 = new Date(b.createdAt);
          return date2 - date1;
        }),
      };
    default:
      return state;
  }
}
export default function WorkoutsContextProvider({ children }) {
  const [state, dispatch] = useReducer(workoutsReducer, { workouts: null });
  console.log(state);
  return (
    <WorkoutsContext.Provider value={{ ...state, dispatch }}>
      {children}
    </WorkoutsContext.Provider>
  );
}
