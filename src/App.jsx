import { Routes, Route } from "react-router-dom";
import Landing from "./landing";
import Login from "./login";
import Dashboard from "./Dashboard";
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  );
}