function TopicLearning({ topic, onBack }) {
    const topicData = {
      "Percentage": {
        concept: "Percentage is a way of expressing a number as a fraction of 100.",
        practice: [
          "What is 10% of 250?",
          "If a price increases from ₹200 to ₹240, what is the percentage increase?"
        ],
      },
      "Fractions": {
        concept: "Fractions represent parts of a whole. Common forms include 1/2, 3/4, etc.",
        practice: [
          "Simplify: 2/4 + 1/4",
          "What is 3/5 of 100?"
        ],
      },
      "Square Roots": {
        concept: "A square root is a number that gives the original number when squared.",
        practice: [
          "What is the square root of 81?",
          "Is √50 a rational number?"
        ],
      }
    };
  
    const data = topicData[topic];
  
    if (!data) return <p>Topic not found.</p>;
  
    const markAsCompleted = () => {
      let completed = JSON.parse(localStorage.getItem("completedTopics") || "[]");
      if (!completed.includes(topic)) {
        completed.push(topic);
        localStorage.setItem("completedTopics", JSON.stringify(completed));
        alert("✅ Topic marked as completed!");
      } else {
        alert("⚠️ Already marked as completed.");
      }
    };
  
    return (
      <div style={{ padding: "1rem", fontFamily: "Arial" }}>
        <button onClick={onBack} style={{ marginBottom: "1rem" }}>← Back to Results</button>
        <h2>{topic}</h2>
        <p><strong>Concept:</strong> {data.concept}</p>
        <h3>Practice Questions:</h3>
        <ul>
          {data.practice.map((q, idx) => (
            <li key={idx}>{q}</li>
          ))}
        </ul>
        <button onClick={markAsCompleted} style={{ marginTop: "1rem" }}>
          ✅ Mark as Completed
        </button>
      </div>
    );
  }
  
  export default TopicLearning;
  