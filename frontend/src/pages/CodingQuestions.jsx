// src/CodingQuestions.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./CodingQuestions.css";
import questions from "../data/questions";

export default function CodingQuestions() {
  const [search, setSearch] = useState("");
  const [filterDifficulty, setFilterDifficulty] = useState("all");
  const [filterPlatform, setFilterPlatform] = useState("all");

  const filteredQuestions = questions.filter((q) => {
    const matchesSearch = q.title.toLowerCase().includes(search.toLowerCase());
    const matchesDifficulty =
      filterDifficulty === "all" || q.difficulty === filterDifficulty;
    const matchesPlatform =
      filterPlatform === "all" || q.platform === filterPlatform;

    return matchesSearch && matchesDifficulty && matchesPlatform;
  });

  return (
    <>
      <div className="navbar">
        <h2>CodeVault</h2>
        <div className="links">
          <Link to="/">Home</Link>
          <Link to="/questions">Questions</Link>
        </div>
      </div>

      <div className="questions-page">
        <h1>Coding Questions</h1>

        <div className="filters">
          <input
            type="text"
            placeholder="Search questions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={filterDifficulty}
            onChange={(e) => setFilterDifficulty(e.target.value)}
          >
            <option value="all">All Difficulties</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>

          <select
            value={filterPlatform}
            onChange={(e) => setFilterPlatform(e.target.value)}
          >
            <option value="all">All Platforms</option>
            <option value="LeetCode">LeetCode</option>
            <option value="HackerRank">HackerRank</option>
            <option value="Codeforces">Codeforces</option>
          </select>
        </div>

        <div className="questions-grid">
          {filteredQuestions.length > 0 ? (
            filteredQuestions.map((q) => (
              <Link
                key={q.id}
                to={`/questions/${q.id}`}
                className={`question-card ${q.difficulty}`}
              >
                <h2>{q.title}</h2>
                <span className={`difficulty ${q.difficulty}`}>
                  {q.difficulty.toUpperCase()}
                </span>

                <div className="tags">
                  {q.tags.map((tag, i) => (
                    <span key={i} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="platform">
                  <img src={q.icon} alt={q.platform} />
                  <span>{q.platform}</span>
                </div>
              </Link>
            ))
          ) : (
            <p className="no-results">No questions found</p>
          )}
        </div>
      </div>
    </>
  );
}
