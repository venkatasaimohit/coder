// src/QuestionDetails.jsx
import React, { useEffect,useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import Editor from "@monaco-editor/react";
import questions from "./data/questions";
import "./QuestionDetails.css";

export default function QuestionDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const qId = parseInt(id, 10);
  const question = questions.find((q) => q.id === qId);

  const [language, setLanguage] = useState("javascript");
  const [code, setCode] = useState("");
  const [output, setOutput] = useState("");
  const [status, setStatus] = useState("Not Attempted");

  useEffect(() => {
    if (!question) {
      navigate("/questions", { replace: true });
      return;
    }

    // load saved code for this question + language, or starter code
    const key = `code_q${qId}_${language}`;
    const saved = localStorage.getItem(key);
    const starter = question.starterCode?.[language] ?? "";
    setCode(saved ?? starter);

    // load solved status
    const solved = localStorage.getItem(`solved_q${qId}`) === "true";
    if (solved) setStatus("Done");
  }, [question, qId, language, navigate]);

  if (!question) return null;

  function saveCode() {
    localStorage.setItem(`code_q${qId}_${language}`, code);
    setOutput("Saved to localStorage.");
  }

  function resetCode() {
    const starter = question.starterCode?.[language] ?? "";
    setCode(starter);
    setOutput("Reset to starter code.");
  }

  function downloadCode() {
    const extMap = { javascript: "js", python: "py", java: "java", cpp: "cpp" };
    const ext = extMap[language] ?? "txt";
    const filename = `${question.title.replace(/\s+/g, "_")}.${ext}`;
    const blob = new Blob([code], { type: "text/plain;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  // NOTE: Run/Submit below currently work only for JavaScript in-browser.
  // For other languages you will later call a judge API (see Part B).
  function runJS() {
    setOutput("");
    try {
      // requires user code to define a function named solve
      // eslint-disable-next-line no-new-func
      const wrapped = new Function(`${code}; return solve;`);
      const fn = wrapped();
      if (typeof fn !== "function") throw new Error("Function 'solve' not found.");
      const tc = question.testCases?.[0];
      if (!tc) {
        setOutput("No testcases to run.");
        return;
      }
      const res = fn(...tc.input);
      setOutput(`Input: ${JSON.stringify(tc.input)}\nOutput: ${JSON.stringify(res)}`);
    } catch (err) {
      setOutput("Error: " + (err.message || err));
    }
  }

  // Submit runs all testcases only for JS here
  function submitJS() {
    setOutput("");
    try {
      const wrapped = new Function(`${code}; return solve;`);
      const fn = wrapped();
      if (typeof fn !== "function") throw new Error("Function 'solve' not found.");
      const tcs = question.testCases ?? [];
      if (!tcs.length) {
        setOutput("No testcases.");
        return;
      }
      let allPass = true;
      const lines = [];
      tcs.forEach((tc, idx) => {
        try {
          const res = fn(...tc.input);
          const pass = JSON.stringify(res) === JSON.stringify(tc.expected);
          lines.push(`Test ${idx + 1}: ${pass ? "PASS" : "FAIL"}\n Input: ${JSON.stringify(tc.input)}\n Expected: ${JSON.stringify(tc.expected)}\n Got: ${JSON.stringify(res)}`);
          if (!pass) allPass = false;
        } catch (e) {
          allPass = false;
          lines.push(`Test ${idx + 1}: ERROR\n  ${e.message || e}`);
        }
      });
      setOutput(lines.join("\n\n"));
      if (allPass) {
        setStatus("Done");
        localStorage.setItem(`solved_q${qId}`, "true");
        localStorage.setItem(`code_q${qId}_${language}`, code);
      } else {
        setStatus("Attempted");
      }
    } catch (err) {
      setOutput("Error: " + (err.message || err));
    }
  }

  return (
    <div className="details-root">
      <div className="details-left">
        <div className="details-header">
          <h1>{question.title}</h1>
          <div className={`difficulty ${question.difficulty}`}>{question.difficulty.toUpperCase()}</div>
        </div>

        <div className="meta-row">
          <div className="platform"><img src={question.icon} alt={question.platform} /><span>{question.platform}</span></div>
          <div className="tags">{question.tags.map((t,i)=> <span className="tag" key={i}>{t}</span>)}</div>
        </div>

        <div className="description">
          <h3>Problem</h3>
          <p>{question.description}</p>

          {question.constraints && (
            <>
              <h4>Constraints</h4>
              <ul>{question.constraints.map((c,i)=> <li key={i}>{c}</li>)}</ul>
            </>
          )}

          {question.examples && (
            <>
              <h4>Examples</h4>
              {question.examples.map((ex,i)=>
                <div className="example" key={i}>
                  <p><b>Input:</b> {ex.input}</p>
                  <p><b>Output:</b> {ex.output}</p>
                  {ex.explanation && <p><b>Explanation:</b> {ex.explanation}</p>}
                </div>
              )}
            </>
          )}
        </div>

        <Link to="/questions" className="back-btn">← Back to Questions</Link>
        <div className="status-row"><strong>Status:</strong> <span className={`status-badge ${status === "Done" ? "done" : status === "Attempted" ? "attempted" : "not"}`}>{status}</span></div>
      </div>

      <div className="details-right">
        <div className="editor-toolbar">
          <select value={language} onChange={(e)=> setLanguage(e.target.value)}>
            <option value="javascript">JavaScript</option>
            <option value="python">Python</option>
            <option value="java">Java</option>
            <option value="cpp">C++</option>
          </select>

          <div className="toolbar-actions">
            <button onClick={saveCode}>Save</button>
            <button onClick={resetCode}>Reset</button>
            <button onClick={downloadCode}>Download</button>

            {/* Run/Submit — JS runs in browser, others require judge (Part B) */}
            {language === "javascript" ? (
              <>
                <button className="run" onClick={runJS}>Run</button>
                <button className="submit" onClick={submitJS}>Submit</button>
              </>
            ) : (
              <>
                <button className="run disabled" title="Run for selected language requires judge API">Run</button>
                <button className="submit disabled" title="Submit for selected language requires judge API">Submit</button>
              </>
            )}
          </div>
        </div>

        <div className="editor-wrapper">
          <Editor
            height="65vh"
            language={language}
            value={code}
            onChange={(val)=> setCode(val)}
            options={{ minimap: { enabled: false }, fontSize: 14, automaticLayout: true }}
          />
        </div>

        <div className="output">
          <h4>Output</h4>
          <pre>{output}</pre>
        </div>
      </div>
    </div>
  );
}
