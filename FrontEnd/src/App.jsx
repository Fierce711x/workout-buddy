import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router";
import useAuthContext from "./hooks/useAuthContext";
import Home from "./pages/home";
import Navbar from "./components/nav";
import Login from "./pages/login";
import Signup from "./pages/signup";
function App() {
  const { user } = useAuthContext();
  return (
    <>
      <title>Workout Buddy</title>
      <div className="App">
        <Router>
          <Navbar />
          <div className="pages">
            <Routes>
              <Route path="/" element={user ? <Home /> : <Navigate to="/login" />} />
              <Route path="/signup" element={!user ? <Signup /> : <Navigate to="/" />} />
              <Route path="/login" element={!user ? <Login /> : <Navigate to="/" />} />
            </Routes>
          </div>
        </Router>
      </div>
    </>
  );
}

export default App;
