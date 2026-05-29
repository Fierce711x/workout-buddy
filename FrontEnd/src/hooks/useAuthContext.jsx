import { useContext } from "react";
import { AuthContext } from "../context/authContext";

export default function useAuthContext() {
  const context = useContext(AuthContext);
  if (!context) {
    throw Error("in auth context probider please");
  }
  return context;
}
