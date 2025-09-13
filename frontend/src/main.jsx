// src/main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import CodingQuestions from "./pages/CodingQuestions";
import QuestionDetails from "./QuestionDetails";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CodingQuestions />} />
        <Route path="/questions" element={<CodingQuestions />} />
        <Route path="/questions/:id" element={<QuestionDetails />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
