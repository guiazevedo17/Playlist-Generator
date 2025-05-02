import React from "react";
import "./ChatBubble.css";

function ChatBubble({ text, sender }) {
  return (
    <div className={`chat-bubble ${sender}`}>
      <p>
        {text.split("\n").map((line, index) => (
          <React.Fragment key={index}>
            {line}
            <br />
          </React.Fragment>
        ))}
      </p>
    </div>
  );
}

export default ChatBubble;
