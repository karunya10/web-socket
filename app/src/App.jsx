import { useState } from "react";
import socket from "./socket";
import "./App.css";
import { useEffect } from "react";
import { Socket } from "engine.io-client";

function App() {
  const [message, setMessage] = useState("");
  const [chatLog, setChatLog] = useState([]);
  const [typing, setTyping] = useState("");

  const handleChange = (e) => {
    setMessage(e.target.value);
    socket.emit("Typing");
    setTimeout(() => {
      socket.emit("StoppedTyping");
    }, 2000);
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (message) {
      socket.emit("send_message", { message });
      setMessage("");
    }
  };

  useEffect(() => {
    const recieveMessageHandler = (data) => {
      console.log("🚀 ~ recieveMessageHandler ~ data:", data);

      setChatLog((prev) => [...prev, data]);
    };

    socket.on("WhoisTyping", (data) => {
      setTyping(data);
    });

    socket.on("StoppedTyping", () => {
      setTyping("");
    });

    socket.on("recieve_message", recieveMessageHandler);

    return () => {
      socket.off("recieve_message", recieveMessageHandler);
    };
  }, []);

  return (
    <div className="App">
      <h1>Live Chat!!!</h1>
      <div>Who is currently typing: {typing}</div>
      <div>
        {chatLog.map((entry, index) => {
          return <p key={index}>{entry.message}</p>;
        })}
      </div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={message}
          placeholder="Type your Message here"
          onChange={handleChange}
        />
        <button type="submit">Send Message</button>
      </form>
    </div>
  );
}

export default App;
