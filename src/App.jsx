import React from "react";
import { Routes, Route } from "react-router-dom";

import TopNav from "./components/TopNav";

import Home from "./pages/Home";
import Career from "./pages/Career";
import Education from "./pages/Education";
import WomenEmpowerment from "./pages/WomenEmpowerment";
import JoinUs from "./pages/JoinUs";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <div>
      <TopNav />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/career" element={<Career />} />
        <Route path="/education" element={<Education />} />
        <Route path="/women-empowerment" element={<WomenEmpowerment />} />
        <Route path="/join-us" element={<JoinUs />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  );
}
