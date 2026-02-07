import { Routes, Route, Navigate } from "react-router-dom";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import RoleSelect from "./pages/RoleSelect";
import Dashboard from "./pages/Dashboard";
import { supabase } from "./supabase";
import { useEffect, useState } from "react";

export default function App() {
  const [session, setSession] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
    });

    supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });
  }, []);

  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route
        path="/login"
        element={!session ? <Login /> : <Navigate to="/dashboard" />}
      />
      <Route
        path="/signup"
        element={!session ? <Signup /> : <Navigate to="/dashboard" />}
      />
      <Route
        path="/select-role"
        element={session ? <RoleSelect /> : <Navigate to="/login" />}
      />
      <Route
        path="/dashboard"
        element={session ? <Dashboard /> : <Navigate to="/login" />}
      />
    </Routes>
  );
}
