import { useEffect, useState } from "react";
import { connectSocket, sendMessage } from "../services/socket";
import "../styles/chat.css";

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [nameInput, setNameInput] = useState("");
  const [username, setUsername] = useState("");
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    if (connected) {
      connectSocket((msg) => {
        setMessages((prev) => [...prev, msg]);
      });
    }
  }, [connected]);

  const handleJoin = () => {
    if (!nameInput.trim()) return;

    setUsername(nameInput);
    setConnected(true);
  };

  const handleSend = () => {
    if (!input.trim()) return;

    sendMessage({
      sender: username,
      content: input,
    });

    setInput("");
  };

  // 🔹 JOIN SCREEN
  if (!connected) {
    return (
      <div className="screen">
        <div className="join-box">
          <h2>Enter your name</h2>
          <input
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            placeholder="Your name"
          />
          <button onClick={handleJoin}>Join Chat</button>
        </div>
      </div>
    );
  }

  // 🔹 CHAT SCREEN
  return (
    <div className="screen">
      <div className="chat-box">

        <div className="header">
          <span>💬 Chat</span>
          <span className="user">{username}</span>
        </div>

        <div className="messages">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={msg.sender === username ? "msg self" : "msg"}
            >
              <strong>{msg.sender}</strong>
              <p>{msg.content}</p>
            </div>
          ))}
        </div>

        <div className="input-area">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type message..."
          />
          <button onClick={handleSend}>Send</button>
        </div>

      </div>
    </div>
  );
}