import React from 'react'
import { Routes, Route } from 'react-router-dom';
import Home from "./pages/Home";
import Exam from "./pages/Exam";
import Result from "./pages/Result";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/exam/:id" element={<Exam />} />
      <Route path="/result" element={<Result />} />
    </Routes>
  );
}

 