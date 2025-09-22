"use client";
import { useAuth } from "../layout";

export default function Chat() {
  const { user, loading } = useAuth();

  if (loading) return <div style={{ padding: 50 }}>Loading...</div>;
  if (!user) return <div style={{ padding: 50 }}>请先登录</div>;

  return (
    <div style={{ padding: 50 }}>
      <h1>AI 聊天</h1>
      <p>👤 {user.email}</p>

      <div style={{
        border: "1px solid #ddd",
        padding: 20,
        marginBottom: 20,
        borderRadius: 8,
        background: "#f9f9f9"
      }}>
        <p><strong>🤖 AI:</strong> 你好！我是你的AI助手，有什么可以帮助你的吗？</p>
        <p><strong>👤 你:</strong> 你好，请介绍一下自己</p>
        <p><strong>🤖 AI:</strong> 我是基于GPT的AI助手，可以回答问题、协助创作、解决问题等。</p>
      </div>

      <div style={{ display: "flex", gap: 10 }}>
        <input
          placeholder="输入消息..."
          style={{ flex: 1, padding: 10 }}
          disabled
        />
        <button style={{ padding: 10 }} disabled>发送</button>
      </div>

      <p style={{ marginTop: 20, color: "#666", fontSize: 14 }}>
        💡 这是演示界面。要实现真实聊天，请按 README.md 开发指南添加 OpenAI API。
      </p>

      <a href="/" style={{ display: "block", marginTop: 20, color: "#007bff" }}>
        ← 返回首页
      </a>
    </div>
  );
}