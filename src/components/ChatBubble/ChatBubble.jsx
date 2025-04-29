import React from "react";
import "./ChatBubble.css";

function ChatBubble({ text, sender }) {
  return (
    <div className={`chat-bubble ${sender}`}>
      <p>{text}</p>
    </div>
  );
}

export default ChatBubble;
