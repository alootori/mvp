import { useState } from "react";
import TopicLearning from "./TopicLearning";

const questions = [
  {
    id: 1,
    question: "What is 25% of 200?",
    options: ["25", "50", "75", "100"],
    correctAnswer: "50",
    topic: "Percentage",
  },
  {
    id: 2,
    question: "Simplify: (3/5) + (2/5)",
    options: ["1", "5/10", "3/10", "4/5"],
    correctAnswer: "1",
    topic: "Fractions",
  },
  {
    id: 3,
    question: "What is the square root of 144?",
    options: ["11", "13", "12", "14"],
    correctAnswer: "12",
    topic: "Square Roots",
  },
];

function App() {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [learningTopic, setLearningTopic] = useState(null); // NEW STATE

  const handleOptionChange = (qid, selectedOption) => {
    setAnswers({ ...answers, [qid]: selectedOption });
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  const incorrectTopics = questions
    .filter((q) => answers[q.id] !== q.correctAnswer)
    .map((q) => q.topic);

  const correctCount = questions.length - incorrectTopics.length;

  // 🟡 If user clicks a topic, show the topic screen
  if (learningTopic) {
    return <TopicLearning topic={learningTopic} onBack={() => setLearningTopic(null)} />;
  }

  // 🟢 Main UI
  return (
    <div style={{ padding: "2rem", fontFamily: "Arial", maxWidth: 600 }}>
      <h1>SSC Math Diagnostic Test</h1>
      {!submitted ? (
        <>
          {questions.map((q) => (
            <div key={q.id} style={{ marginBottom: "1.5rem" }}>
              <p><strong>{q.id}. {q.question}</strong></p>
              {q.options.map((option) => (
                <label key={option} style={{ display: "block" }}>
                  <input
                    type="radio"
                    name={`question-${q.id}`}
                    value={option}
                    checked={answers[q.id] === option}
                    onChange={() => handleOptionChange(q.id, option)}
                  />
                  {option}
                </label>
              ))}
            </div>
          ))}
          <button onClick={handleSubmit}>Submit Answers</button>
        </>
      ) : (
        <>
          <h2>Test Completed ✅</h2>
          <p>You got <strong>{correctCount}</strong> out of {questions.length} correct.</p>

          {incorrectTopics.length > 0 ? (
            <>
              <h3>🧠 Recommended Topics to Review:</h3>
              <ul>
                  {incorrectTopics.map((topic, index) => {
                    const completedTopics = JSON.parse(localStorage.getItem("completedTopics") || "[]");
                    const isCompleted = completedTopics.includes(topic);
                    return (
                      <li key={index}>
                        <button onClick={() => setLearningTopic(topic)}>
                          📘 {topic}
                        </button>
                        {isCompleted && <span style={{ marginLeft: "8px", color: "green" }}>✔️ Completed</span>}
                      </li>
                    );
                  })}
                </ul>

            </>
          ) : (
            <p>🎉 Excellent! You got everything right. No topics to review.</p>
          )}
        </>
      )}
    </div>
  );
}

export default App;
