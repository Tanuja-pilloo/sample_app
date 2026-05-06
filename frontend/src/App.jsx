import { useEffect, useState } from "react";
import axios from "axios";

export default function App() {
  const [name, setName] = useState("");
  const [feedback, setFeedback] = useState("");
  const [data, setData] = useState([]);

  const API = "http://127.0.0.1:5000";

  const getFeedbacks = async () => {
    const res = await axios.get(`${API}/feedbacks`);
    setData(res.data);
  };

  const submitFeedback = async () => {
    await axios.post(`${API}/feedback`, {
      name,
      feedback,
    });

    setName("");
    setFeedback("");

    getFeedbacks();
  };

  useEffect(() => {
    getFeedbacks();
  }, []);

  return (
    <div style={{ padding: "40px" }}>
      <h1>Student Feedback System</h1>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <textarea
        placeholder="Feedback"
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
      />

      <br /><br />

      <button onClick={submitFeedback}>
        Submit
      </button>

      <hr />

      {data.map((item) => (
        <div key={item.id}>
          <h3>{item.name}</h3>
          <p>{item.feedback}</p>
        </div>
      ))}
    </div>
  );
}