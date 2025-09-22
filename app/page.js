"use client";
import { useState } from "react";
import { useAuth } from "./layout";

export default function Home() {
  const { user, loading, signInWithEmail, signOut } = useAuth();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email) return;
    const { error } = await signInWithEmail(email);
    if (!error) setSent(true);
  };

  if (loading) return <div style={{ padding: 50 }}>Loading...</div>;

  return (
    <div style={{ padding: 50, maxWidth: 400, margin: "0 auto" }}>
      <h1>AI Chat</h1>

      {!user ? (
        sent ? (
          <div>
            <p>✅ 邮件已发送到 {email}</p>
            <p>点击邮件中的链接登录</p>
            <button onClick={() => { setSent(false); setEmail(""); }}>
              重新发送
            </button>
          </div>
        ) : (
          <form onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="输入邮箱"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ width: "100%", padding: 10, marginBottom: 10 }}
              required
            />
            <button type="submit" style={{ width: "100%", padding: 10 }}>
              发送登录链接
            </button>
          </form>
        )
      ) : (
        <div>
          <p>👋 欢迎，{user.email}</p>
          <a href="/chat" style={{
            display: "block",
            padding: 10,
            background: "#007bff",
            color: "white",
            textDecoration: "none",
            textAlign: "center",
            marginBottom: 10
          }}>
            开始聊天
          </a>
          <button onClick={signOut} style={{ width: "100%", padding: 10 }}>
            退出登录
          </button>
        </div>
      )}
    </div>
  );
}