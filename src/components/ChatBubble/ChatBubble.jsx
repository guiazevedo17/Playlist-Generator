import React from "react";
import "./ChatBubble.css";

function ChatBubble({ content, role }) {
  return (
    <div className={`chat-bubble ${role}`}>
      <p>
        {content.split("\n").map((line, index) => (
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
