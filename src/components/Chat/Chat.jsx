import React from "react";
import { useEffect, useRef } from "react";
import "./Chat.css";
import ChatBubble from "../ChatBubble";
import PlaylistCard from "../PlaylistCard";

function isOrderedList(text) {
  if (typeof text !== "string") return false;

  // Regex que verifica se o texto contém pelo menos 2 linhas que começam com número + ponto
  const orderedListPattern = /^(\d+\..+)(\n\d+\..+)+$/m;
  return orderedListPattern.test(text.trim());
}

function parseOrderedList(text) {
  if (typeof text !== "string") return [];
  const lines = text.trim().split("\n");
  const items = lines.map(line => line.replace(/^\d+\.\s*/, "").trim());
  return items.filter(item => item.length > 0);
}

function Chat({ messages }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="chat-container">
      {messages.map((message, index) => {
        const content =
          typeof message.content === "string" ? message.content.trim() : "";

        if (isOrderedList(content)) {
          const items = parseOrderedList(content);
          return (
            <PlaylistCard key={index} items={items} />
          );
        } else {
          return (
            <ChatBubble key={index} content={content} role={message.role} />
          );
        }
      })}
      <div ref={bottomRef} />
    </div>
  );
}

export default Chat;
