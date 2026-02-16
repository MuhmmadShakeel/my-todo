import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";


import Navbar from "./component/common/Navbar";
import Home from "./component/hOME";
import Login from './component/auth/Login'
import Signup from './component/auth/Signup'
import Footer from "./component/common/Footer";

function App() {
  return (
    <Router>
     
        <Navbar/>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
        <Footer />
   
    </Router>
  );
}

export default App;
