import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} >
        <Route path="about" element={<h1>About Page</h1>} />
        <Route path="contact" element={<h1>Contact Page</h1>} />
        <Route path="register" element={<h1>Register Page</h1>} />
        <Route path="login" element={<h1>Login Page</h1>} />
        </Route>
        <Route path="*" element={<h1>404 Not Found</h1>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
