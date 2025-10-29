// src/App.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";
import Homepage from "./pages/Homepage";
import Loginpage from "./pages/Loginpage";
import Abouthpage from "./pages/Abouthpage";
import Signuppage from "./pages/Signuppage";
import ProfilePage from "./pages/ProfilePage";
import Bookingpage from "./pages/Bookingpage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Homepage />} />
      <Route path="/login" element={<Loginpage />} />
      <Route path="/abouth" element={<Abouthpage />} />
      <Route path="/signup" element={<Signuppage />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/booking" element={<Bookingpage />} />

    </Routes>
  );
}

export default App;
