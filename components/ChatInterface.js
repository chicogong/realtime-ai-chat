"use client";
import { useState, useRef, useEffect } from "react";
import { useAuth } from "./AuthProvider";

export default function ChatInterface() {
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // 自动滚动到最新消息
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = { role: "user", content: input };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages }),
      });

      if (!response.ok) throw new Error("Network response was not ok");

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let aiMessage = { role: "assistant", content: "" };
      setMessages([...newMessages, aiMessage]);

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const text = decoder.decode(value);
        aiMessage.content += text;
        setMessages([...newMessages, { ...aiMessage }]);
      }
    } catch (error) {
      console.error("Error:", error);
      setMessages([...newMessages, {
        role: "assistant",
        content: "抱歉，发生了错误。请稍后重试。"
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      height: "100vh",
      maxWidth: "800px",
      margin: "0 auto",
      padding: "20px",
    }}>
      {/* 标题栏 */}
      <div style={{
        padding: "20px",
        borderBottom: "1px solid #e5e5e5",
        marginBottom: "20px",
      }}>
        <h1 style={{ margin: 0, fontSize: "24px", fontWeight: "600" }}>
          AI 智能助手
        </h1>
        <p style={{ margin: "8px 0 0 0", color: "#666", fontSize: "14px" }}>
          Hi {user?.email}, 有什么可以帮助您的吗？
        </p>
      </div>

      {/* 消息列表 */}
      <div style={{
        flex: 1,
        overflowY: "auto",
        padding: "20px",
        backgroundColor: "#f9f9f9",
        borderRadius: "8px",
      }}>
        {messages.length === 0 && (
          <div style={{
            textAlign: "center",
            color: "#999",
            padding: "40px",
          }}>
            <p>👋 开始对话吧！</p>
            <p style={{ fontSize: "14px", marginTop: "10px" }}>
              您可以问我任何问题，我会尽力为您解答
            </p>
          </div>
        )}
        {messages.map((msg, index) => (
          <div
            key={index}
            style={{
              marginBottom: "16px",
              display: "flex",
              justifyContent: msg.role === "user" ? "flex-end" : "flex-start",
            }}
          >
            <div style={{
              maxWidth: "70%",
              padding: "12px 16px",
              borderRadius: "12px",
              backgroundColor: msg.role === "user" ? "#007bff" : "#fff",
              color: msg.role === "user" ? "#fff" : "#333",
              boxShadow: "0 1px 2px rgba(0,0,0,0.1)",
            }}>
              <div style={{
                fontSize: "12px",
                marginBottom: "4px",
                opacity: 0.8,
                fontWeight: "500",
              }}>
                {msg.role === "user" ? "您" : "AI 助手"}
              </div>
              <div style={{ whiteSpace: "pre-wrap" }}>{msg.content}</div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div style={{
            display: "flex",
            justifyContent: "flex-start",
            marginBottom: "16px",
          }}>
            <div style={{
              padding: "12px 16px",
              borderRadius: "12px",
              backgroundColor: "#fff",
              boxShadow: "0 1px 2px rgba(0,0,0,0.1)",
            }}>
              <div style={{ color: "#999" }}>AI 正在思考...</div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* 输入框 */}
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          gap: "10px",
          padding: "20px",
          borderTop: "1px solid #e5e5e5",
          backgroundColor: "#fff",
        }}
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="输入您的问题..."
          disabled={isLoading}
          style={{
            flex: 1,
            padding: "12px 16px",
            border: "1px solid #ddd",
            borderRadius: "24px",
            fontSize: "14px",
            outline: "none",
          }}
        />
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          style={{
            padding: "12px 32px",
            backgroundColor: isLoading || !input.trim() ? "#ccc" : "#007bff",
            color: "#fff",
            border: "none",
            borderRadius: "24px",
            fontSize: "14px",
            fontWeight: "500",
            cursor: isLoading || !input.trim() ? "not-allowed" : "pointer",
          }}
        >
          {isLoading ? "发送中..." : "发送"}
        </button>
      </form>
    </div>
  );
}