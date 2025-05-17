import React from "react";
import { useEffect, useRef } from "react";
import "./Chat.css";
import ChatBubble from "../ChatBubble";

function Chat({ messages }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="chat-container">
      {messages.map((message, index) => (
        <ChatBubble key={index} text={message.text.trim()} sender={message.sender} />
      ))}
      <div ref={bottomRef} />
    </div>
  );
}

export default Chat;
