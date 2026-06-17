import { useState, useRef, useEffect } from "react";
import axios from "axios";
import "./App.css";
import { useNavigate } from "react-router-dom";

function Chat() {
  const navigate = useNavigate();
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const chatRef = useRef(null);

  const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
  const MODEL_URL = `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${API_KEY}`;

  // SAVE FAVORITE
  async function saveFavorite(recipeText) {
    try {
      const user = JSON.parse(localStorage.getItem("bujji_user"));
      if (!user) return alert("Please login first!");

      await axios.post("http://localhost:5000/api/favorites", {
        userId: user.id,
        title: recipeText.split("\n")[0].slice(0, 30),
        recipe: recipeText
      });

      alert("❤️ Saved to Favorites!");
    } catch (error) {
      console.error(error);
      alert("Failed to save favorite.");
    }
  }

  // GENERATE RECIPE
  async function generateAnswer() {
    if (!question.trim()) return;

    const userMessage = question.trim();
    setAnswer("");
    setIsLoading(true);
    setQuestion("");

    try {
      const response = await axios.post(MODEL_URL, {
        contents: [
          {
            parts: [
              {
                text: `Generate a clear recipe using these ingredients: ${userMessage}. 
                Keep it simple, readable, and step-by-step.`,
              },
            ],
          },
        ],
      });

      const fullText =
        response.data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        "No response";

      let index = 0;
      const batchSize = 4;

      const typingInterval = setInterval(() => {
        setAnswer((prev) => prev + fullText.slice(index, index + batchSize));
        index += batchSize;
        if (index >= fullText.length) clearInterval(typingInterval);
      }, 20);

    } catch (error) {
      setAnswer("Error generating recipe.");
    } finally {
      setIsLoading(false);
    }
  }

  // AUTO SCROLL
  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [answer]);

  return (
    <div className="page-bg">
      <div className="chat-container">

        {/* HEADER */}
        <div className="header-row">
          <div className="header">
            🍔 Recipe Recommendation System
            <p className="sub-title">Enter ingredients & get instant recipes!</p>
          </div>

          <button
            className="header-fav-btn"
            onClick={() => navigate("/favorites")}
          >
            ❤️ Favorites
          </button>
        </div>

        {/* RECIPE AREA */}
        <div className="chat" ref={chatRef}>
          {answer && (
            <div className="recipe-box">

              <div className="chat-message bot-message">
                {answer.split("\n").map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>

              {/* ⭐ SMALL FAVORITE BUTTON */}
              <div className="recipe-btn-container">
                <button
                  className="fav-btn"
                  onClick={() => saveFavorite(answer)}
                >
                  ❤️ Add to Favorites
                </button>
              </div>

            </div>
          )}
        </div>

        {/* INPUT */}
        <div className="input-container">
          <textarea
            placeholder="Enter ingredients..."
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                generateAnswer();
              }
            }}
          ></textarea>

          <button
            onClick={generateAnswer}
            disabled={isLoading || !question.trim()}
          >
            {isLoading ? "Cooking..." : "Generate Recipe"}
          </button>
        </div>

      </div>
    </div>
  );
}

export default Chat;
